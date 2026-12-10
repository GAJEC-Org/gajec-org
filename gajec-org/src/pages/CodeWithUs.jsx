import { useEffect, useRef, useState } from "react";
import "../assets/styles/components/CodeWithUs.css";
import SectionTitle from "../components/UI/SectionTitle";
import Icon from "../components/UI/Icon";
import { LANGUAGES, dateKey, setForDate, testsFor } from "../data/challenges";
import { JudgeError, runTests } from "../lib/judge";

const STORAGE = {
  lang: "gajec-code-lang",
  solved: "gajec-code-solved",
  drafts: "gajec-code-drafts",
};

// localStorage can be blocked (private mode, strict settings), so never let it throw.
const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: progress simply won't persist */
  }
};

const pad = (n) => String(n).padStart(2, "0");

const untilMidnight = (date) => {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
  const mins = Math.max(1, Math.ceil((next - date) / 60000));
  const h = Math.floor(mins / 60);
  return h > 0 ? `${h}h ${mins % 60}m` : `${mins}m`;
};

const clip = (text, max = 1500) => (text.length > max ? `${text.slice(0, max)}\n… (output cut)` : text);

const verdict = (r) => {
  if (r.passed) return "Passed";
  if (r.statusId === 3) return "Wrong answer";
  if (r.statusId === 5) return "Time limit exceeded";
  if (r.statusId === 6) return "Compilation error";
  if (r.statusId >= 7 && r.statusId <= 12) return "Runtime error";
  return r.status || "Runner error";
};

const CopyButton = ({ text }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => {
    const t = timer;
    return () => clearTimeout(t.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button type="button" className="mini-btn" onClick={copy}>
      <Icon name={copied ? "check" : "copy"} size={14} />
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
};

const CodeEditor = ({ label, filename, value, dirty, running, onChange, onReset, onRun }) => {
  const leaveNext = useRef(false);
  const rows = Math.min(Math.max(value.split("\n").length + 1, 12), 34);

  // Tab indents like a code editor. Press Esc first to let Tab move focus away again.
  const onKeyDown = (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      onRun();
      return;
    }
    if (e.key === "Escape") {
      leaveNext.current = true;
      return;
    }
    if (e.key !== "Tab" || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
    if (leaveNext.current) {
      leaveNext.current = false;
      return;
    }
    e.preventDefault();
    const el = e.currentTarget;
    const start = el.selectionStart;
    onChange(`${value.slice(0, start)}    ${value.slice(el.selectionEnd)}`);
    requestAnimationFrame(() => {
      el.selectionStart = el.selectionEnd = start + 4;
    });
  };

  return (
    <div className="editor">
      <div className="editor__bar">
        <span className="editor__file mono">
          <Icon name="code" size={14} />
          {filename}
          {dirty && <i className="editor__dirty" title="Edited" />}
        </span>
        <div className="editor__actions">
          <button type="button" className="mini-btn" onClick={onReset} disabled={!dirty}>
            <Icon name="reset" size={14} />
            Reset
          </button>
          <CopyButton text={value} />
          <button type="button" className="mini-btn mini-btn--run" onClick={onRun} disabled={running}>
            {running ? <span className="spinner" aria-hidden="true" /> : <Icon name="play" size={14} />}
            {running ? "Running…" : "Run"}
          </button>
        </div>
      </div>
      <textarea
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={() => {
          leaveNext.current = false;
        }}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        aria-label={label}
      />
      <p className="editor__hint mono">Ctrl/⌘ + Enter to run · Tab indents · Esc, then Tab to move on</p>
    </div>
  );
};

const RunResults = ({ run, total }) => {
  if (!run) return null;

  if (run.phase === "running") {
    return (
      <div className="runbox is-running" role="status">
        <span className="spinner" aria-hidden="true" />
        <p>Running your code against {total} tests…</p>
      </div>
    );
  }

  if (run.phase === "error") {
    return (
      <div className="runbox is-error" role="alert">
        <p>{run.message}</p>
      </div>
    );
  }

  const { results } = run;
  const passed = results.filter((r) => r.passed).length;
  const allPassed = passed === results.length;
  const compile = results.find((r) => r.statusId === 6);
  const firstFailed = results.findIndex((r) => !r.passed);

  return (
    <div className={`runbox ${allPassed ? "is-pass" : "is-fail"}`} role="status">
      <div className="runbox__head">
        <span className="runbox__icon">
          <Icon name={allPassed ? "check" : "close"} size={16} strokeWidth={2.6} />
        </span>
        <div>
          <strong>
            {allPassed
              ? `All ${results.length} tests passed`
              : compile
                ? "Compilation error"
                : `${passed} of ${results.length} tests passed`}
          </strong>
          <p>
            {allPassed
              ? "Challenge complete. Nice work!"
              : compile
                ? "Your code didn't compile. Fix the error below and run it again."
                : "Open a failed test to compare your output with the expected one."}
          </p>
        </div>
      </div>

      {compile ? (
        <pre className="runbox__error">{clip(compile.error || "No compiler output.")}</pre>
      ) : (
        <ul className="tests">
          {results.map((r, i) =>
            r.passed ? (
              <li key={r.name} className="test is-pass">
                <span className="test__row">
                  <Icon name="check" size={14} strokeWidth={2.6} />
                  <span>{r.name}</span>
                  <em>{r.time != null ? `${r.time} ms` : ""}</em>
                </span>
              </li>
            ) : (
              <li key={r.name} className="test is-fail">
                <details open={i === firstFailed}>
                  <summary className="test__row">
                    <Icon name="close" size={14} strokeWidth={2.6} />
                    <span>{r.name}</span>
                    <em>{verdict(r)}</em>
                  </summary>
                  <div className="test__body">
                    <div>
                      <p className="label mono">Input</p>
                      <pre>{clip(r.input)}</pre>
                    </div>
                    <div>
                      <p className="label mono">Expected</p>
                      <pre>{clip(r.expected)}</pre>
                    </div>
                    <div>
                      <p className="label mono">Your output</p>
                      <pre>{clip(r.stdout) || "(nothing printed)"}</pre>
                    </div>
                    {r.error && (
                      <div>
                        <p className="label mono">Error</p>
                        <pre>{clip(r.error)}</pre>
                      </div>
                    )}
                  </div>
                </details>
              </li>
            ),
          )}
        </ul>
      )}
    </div>
  );
};

const ProblemCard = ({
  problem,
  index,
  open,
  onToggle,
  lang,
  solved,
  onSolved,
  code,
  onCodeChange,
}) => {
  const bodyId = `problem-${problem.id}`;
  const starter = problem.starter[lang.id];
  const solution = problem.solution[lang.id];
  const tests = testsFor(problem);
  const [runs, setRuns] = useState({}); // latest run per language
  const abortRef = useRef(null);
  const run = runs[lang.id];
  const running = run?.phase === "running";

  useEffect(() => () => abortRef.current?.abort(), []);

  const runCode = async () => {
    if (running) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const key = lang.id;
    setRuns((r) => ({ ...r, [key]: { phase: "running" } }));
    try {
      const results = await runTests({ lang: key, code, tests, signal: controller.signal });
      setRuns((r) => ({ ...r, [key]: { phase: "done", results } }));
      if (results.every((x) => x.passed)) onSolved();
    } catch (err) {
      if (err.name === "AbortError") return;
      const message =
        err instanceof JudgeError
          ? err.message
          : "Something went wrong while running your code. Please try again.";
      setRuns((r) => ({ ...r, [key]: { phase: "error", message } }));
    }
  };

  return (
    <article className={`problem ${open ? "is-open" : ""} ${solved ? "is-solved" : ""}`}>
      <button
        type="button"
        className="problem__head"
        aria-expanded={open}
        aria-controls={open ? bodyId : undefined}
        onClick={onToggle}
      >
        <span className="problem__num mono">{pad(index + 1)}</span>
        <span className="problem__main">
          <strong>{problem.title}</strong>
          <span className="problem__meta">
            <span className={`tag tag--${problem.difficulty.toLowerCase()}`}>{problem.difficulty}</span>
            {problem.topics.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </span>
        </span>
        <span
          className={`problem__status ${solved ? "is-done" : ""}`}
          role="img"
          aria-label={solved ? "Solved" : "Not solved yet"}
        >
          {solved && <Icon name="check" size={14} strokeWidth={2.6} />}
        </span>
        <Icon name="down" size={18} className="problem__chev" />
      </button>

      {open && (
        <div id={bodyId} className="problem__body">
          <p className="problem__text">{problem.description}</p>

          <div className="spec">
            <div className="spec__item">
              <p className="label mono">Input</p>
              <p>{problem.input}</p>
            </div>
            <div className="spec__item">
              <p className="label mono">Output</p>
              <p>{problem.output}</p>
            </div>
          </div>

          <div>
            <p className="label mono">Constraints</p>
            <ul className="constraints">
              {problem.constraints.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mono">Examples</p>
            <div className="examples">
              {problem.examples.map((ex, i) => (
                <div className="example" key={i}>
                  <div className="example__box">
                    <p className="label mono">Input</p>
                    <pre>{ex.input}</pre>
                  </div>
                  <div className="example__box">
                    <p className="label mono">Output</p>
                    <pre>{ex.output}</pre>
                  </div>
                  {ex.note && <p className="example__note">{ex.note}</p>}
                </div>
              ))}
            </div>
          </div>

          <CodeEditor
            label={`${problem.title}: ${lang.label} code`}
            filename={lang.file}
            value={code}
            dirty={code !== starter}
            running={running}
            onChange={onCodeChange}
            onReset={() => onCodeChange(starter)}
            onRun={runCode}
          />

          <RunResults run={run} total={tests.length} />

          <div className="hints">
            {problem.hints.map((hint, i) => (
              <details className="reveal" key={i}>
                <summary>
                  <span>Hint {i + 1}</span>
                  <Icon name="down" size={16} />
                </summary>
                <div className="reveal__body">
                  <p>{hint}</p>
                </div>
              </details>
            ))}

            <details className="reveal">
              <summary>
                <span>Reference solution ({lang.label})</span>
                <Icon name="down" size={16} />
              </summary>
              <div className="reveal__body">
                <p>Spoiler ahead. Give it an honest try first, then compare your approach.</p>
                <div className="editor">
                  <div className="editor__bar">
                    <span className="editor__file mono">
                      <Icon name="code" size={14} />
                      {lang.file}
                    </span>
                    <div className="editor__actions">
                      <CopyButton text={solution} />
                    </div>
                  </div>
                  <pre className="editor__code">{solution}</pre>
                </div>
              </div>
            </details>
          </div>

          <p className={`problem__foot ${solved ? "is-done" : ""}`}>
            {solved ? (
              <>
                <Icon name="check" size={15} strokeWidth={2.6} />
                Solved. Your code passed every test.
              </>
            ) : (
              `Press Run. Pass all ${tests.length} tests and the challenge is marked complete automatically.`
            )}
          </p>
        </div>
      )}
    </article>
  );
};

const CodeWithUs = () => {
  const [now, setNow] = useState(() => new Date());
  const [openId, setOpenId] = useState(undefined); // undefined = first problem, null = all closed
  const [langId, setLangId] = useState(() => {
    const saved = load(STORAGE.lang, "java");
    return LANGUAGES.some((l) => l.id === saved) ? saved : "java";
  });
  const [solvedState, setSolvedState] = useState(() =>
    load(STORAGE.solved, { date: "", ids: [] }),
  );
  const [drafts, setDrafts] = useState(() => load(STORAGE.drafts, {}));

  useEffect(() => {
    document.title = "Code With Us · GAJEC";
  }, []);

  // Keep "today" accurate: roll over at midnight and when the tab wakes up again.
  useEffect(() => {
    const tick = () => setNow(new Date());
    const timer = setInterval(tick, 30000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);

  // One set per day, picked at random (but identically for everyone) from the pool of themes.
  const today = dateKey(now);
  const set = setForDate(now);
  const lang = LANGUAGES.find((l) => l.id === langId) ?? LANGUAGES[0];

  const solved = solvedState.date === today ? solvedState.ids : [];
  const solvedCount = set.problems.filter((p) => solved.includes(p.id)).length;

  const activeId =
    openId === null
      ? null
      : set.problems.some((p) => p.id === openId)
        ? openId
        : set.problems[0].id;

  const chooseLang = (id) => {
    setLangId(id);
    save(STORAGE.lang, id);
  };

  const markSolved = (id) => {
    if (solved.includes(id)) return;
    const next = { date: today, ids: [...solved, id] };
    setSolvedState(next);
    save(STORAGE.solved, next);
  };

  const changeCode = (problem, value) => {
    const key = `${problem.id}:${lang.id}`;
    const next = { ...drafts };
    if (value === problem.starter[lang.id]) delete next[key];
    else next[key] = value;
    setDrafts(next);
    save(STORAGE.drafts, next);
  };

  return (
    <section className="section codepage">
      <div className="container">
        <SectionTitle
          index="—"
          label="Code With Us"
          title="Daily Challenges"
          subtitle="A fresh set of 3 problems every day · Java, Python & C++"
        />

        <div className="setcard">
          <div className="setcard__main">
            <p className="eyebrow">
              Today ·{" "}
              {now.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
            </p>
            <h3>{set.theme}</h3>
            <p>{set.blurb}</p>
          </div>
          <div className="setcard__meta">
            <p className="mono">
              {solvedCount} / {set.problems.length} solved
            </p>
            <div
              className="progress"
              role="progressbar"
              aria-label="Problems solved in this set"
              aria-valuemin={0}
              aria-valuemax={set.problems.length}
              aria-valuenow={solvedCount}
            >
              <span style={{ width: `${(solvedCount / set.problems.length) * 100}%` }} />
            </div>
            <p className="setcard__note mono">Next set in {untilMidnight(now)}</p>
          </div>
        </div>

        <div className="codebar">
          <p className="codebar__label mono">Choose your language</p>
          <div className="lang" role="radiogroup" aria-label="Programming language">
            {LANGUAGES.map((l) => (
              <label key={l.id} className={`lang__opt ${l.id === lang.id ? "is-active" : ""}`}>
                <input
                  type="radio"
                  name="code-lang"
                  value={l.id}
                  checked={l.id === lang.id}
                  onChange={() => chooseLang(l.id)}
                />
                <span>{l.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="problems">
          {set.problems.map((problem, i) => (
            <ProblemCard
              key={problem.id}
              problem={problem}
              index={i}
              open={activeId === problem.id}
              onToggle={() => setOpenId(activeId === problem.id ? null : problem.id)}
              lang={lang}
              solved={solved.includes(problem.id)}
              onSolved={() => markSolved(problem.id)}
              code={drafts[`${problem.id}:${lang.id}`] ?? problem.starter[lang.id]}
              onCodeChange={(value) => changeCode(problem, value)}
            />
          ))}
        </div>

        <p className="codepage__note">
          A new set, picked at random from our pool of themes, unlocks every day at midnight (your
          local time). Everyone gets the same set on the same day, so you can compare notes with
          friends.
        </p>
      </div>
    </section>
  );
};

export default CodeWithUs;
