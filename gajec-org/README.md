# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Code With Us (daily challenges)

The floating GAJEC logo opens `/code-with-us`: a new set of 3 problems every day (Java, Python or C++).
The set is picked pseudo-randomly from the pool in `src/data/challenges/`, using the visitor's local date,
so everyone sees the same set on the same day and no set repeats until the whole pool has been used.

**Adding challenges:** add a problem to a set file (or a new set file listed in `SETS` in `index.js`) and,
for hidden tests, add entries to `tests.js`. Every problem needs a reference solution in all three languages;
the starter code is generated from the same parts, so the two always match.

**Running code** uses a Judge0-compatible API through a same-origin proxy (`/judge/*`), so the site's
Content-Security-Policy stays strict and API keys never reach the browser.

| Setting | Where | Default |
| --- | --- | --- |
| `JUDGE_URL` | Docker `ENV` / local shell (dev server) | `https://ce.judge0.com` |
| `JUDGE_HOST` | Docker `ENV` (Host header sent upstream) | `ce.judge0.com` |
| `JUDGE_AUTH_TOKEN` | Docker `ENV` (sent as `X-Auth-Token`, optional) | empty |

The public `ce.judge0.com` instance is free but throttles per IP, and all visitors share your server's IP.
It is fine for trying things out; for real traffic run your own Judge0 CE (or a hosted one) and point
`JUDGE_URL` / `JUDGE_HOST` at it. Local development: `JUDGE_URL=http://localhost:2358 npm run dev`.
