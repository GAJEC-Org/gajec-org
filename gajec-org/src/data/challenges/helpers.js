// Raw template tag for code snippets: keeps backslashes (e.g. "\n", "\\s+") untouched
// and drops the first line break so snippets can start on their own line.
export const c = (strings, ...values) =>
  String.raw(strings, ...values).replace(/^\n/, "");

// Builds a problem for the Code With Us page.
//
// Every language entry in `code` is either:
//   { head, stub, body, tail }   -> starter = head + stub + tail
//                                   solution = head + body + tail
//   { starter, solution }        -> full programs (used when a helper function is needed)
export const define = (problem) => {
  const { code, ...rest } = problem;
  const starter = {};
  const solution = {};

  for (const [lang, parts] of Object.entries(code)) {
    starter[lang] = parts.starter ?? parts.head + parts.stub + parts.tail;
    solution[lang] = parts.solution ?? parts.head + parts.body + parts.tail;
  }

  return { ...rest, starter, solution };
};
