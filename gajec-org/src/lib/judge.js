// Talks to a Judge0-compatible code execution API through the same-origin "/judge" proxy
// (see nginx.conf and vite.config.js). The browser never talks to the execution service
// directly, which keeps the site's Content-Security-Policy (connect-src 'self') intact.

const BASE = "/judge";
const POLL_MS = 900;
const MAX_WAIT_MS = 60000;

export class JudgeError extends Error {}

// Judge0 uses numeric language ids that differ between versions, so look them up by name.
const MATCHERS = {
  java: /^Java \(/i,
  python: /^Python \(3/i,
  cpp: /^C\+\+ \(GCC/i,
};

let languagesPromise = null;

const version = (name) => (name.match(/\d+(\.\d+)*/)?.[0] ?? "0").split(".").map(Number);
const compareVersions = (a, b) => {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const diff = (a[i] ?? 0) - (b[i] ?? 0);
    if (diff) return diff;
  }
  return 0;
};

const toBase64 = (text) => {
  let binary = "";
  new TextEncoder().encode(text).forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
};
const fromBase64 = (text) => {
  if (!text) return "";
  try {
    return new TextDecoder().decode(Uint8Array.from(atob(text), (ch) => ch.charCodeAt(0)));
  } catch {
    return "";
  }
};

const sleep = (ms, signal) =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true },
    );
  });

const request = async (path, options = {}) => {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, options);
  } catch (err) {
    if (err.name === "AbortError") throw err;
    throw new JudgeError("Could not reach the code runner. Check your connection and try again.");
  }
  if (res.status === 429) {
    throw new JudgeError("The code runner is busy right now. Wait a minute and run again.");
  }
  if (!res.ok) {
    throw new JudgeError(`The code runner returned an error (${res.status}). Please try again shortly.`);
  }
  return res.json();
};

const loadLanguages = async () => {
  const list = await request("/languages");
  const ids = {};
  for (const [key, matcher] of Object.entries(MATCHERS)) {
    const best = list
      .filter((l) => matcher.test(l.name))
      .sort((a, b) => compareVersions(version(b.name), version(a.name)))[0];
    if (best) ids[key] = best.id;
  }
  return ids;
};

const languageId = async (lang) => {
  languagesPromise ??= loadLanguages().catch((err) => {
    languagesPromise = null; // allow a retry on the next run
    throw err;
  });
  const ids = await languagesPromise;
  if (!ids[lang]) throw new JudgeError("This language isn't available on the code runner right now.");
  return ids[lang];
};

// Judge0 status ids: 1 queued, 2 running, 3 finished, 5 time limit, 6 compile error, 7-12 runtime errors.
const isFinished = (s) => s.status_id > 2;

const normalize = (text) =>
  text
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();

const describe = (s) => {
  const message = fromBase64(s.message);
  const stderr = fromBase64(s.stderr);
  const compile = fromBase64(s.compile_output);
  return {
    statusId: s.status_id,
    status: s.status?.description ?? "",
    stdout: fromBase64(s.stdout),
    error: [compile, stderr, message].filter(Boolean).join("\n").trim(),
    time: s.time ? Math.round(parseFloat(s.time) * 1000) : null,
  };
};

// Runs `code` against every test and resolves with one result per test.
// Each test is { name, input, output, hidden }.
export const runTests = async ({ lang, code, tests, signal }) => {
  const id = await languageId(lang);

  const submissions = tests.map((t) => ({
    language_id: id,
    source_code: toBase64(code),
    stdin: toBase64(t.input.endsWith("\n") ? t.input : `${t.input}\n`),
    memory_limit: 256000,
  }));

  const created = await request("/submissions/batch?base64_encoded=true", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ submissions }),
    signal,
  });
  const tokens = created.map((entry) => entry.token);
  if (tokens.some((t) => !t)) throw new JudgeError("The code runner rejected this submission.");

  const fields = "token,stdout,stderr,compile_output,message,status_id,status,time";
  const query = `/submissions/batch?base64_encoded=true&fields=${fields}&tokens=${tokens.join(",")}`;
  const started = Date.now();
  let pending;

  for (;;) {
    await sleep(POLL_MS, signal);
    const data = await request(query, { signal });
    pending = data.submissions;
    if (pending.every(isFinished)) break;
    if (Date.now() - started > MAX_WAIT_MS) {
      throw new JudgeError("The code runner took too long to respond. Please try again.");
    }
  }

  // Results come back in the same order as the tokens we asked for.
  const byToken = new Map(pending.map((s) => [s.token, s]));
  return tokens.map((token, i) => {
    const run = describe(byToken.get(token));
    const test = tests[i];
    const finished = run.statusId === 3;
    return {
      name: test.name,
      hidden: test.hidden,
      input: test.input,
      expected: test.output,
      ...run,
      passed: finished && normalize(run.stdout) === normalize(test.output),
    };
  });
};
