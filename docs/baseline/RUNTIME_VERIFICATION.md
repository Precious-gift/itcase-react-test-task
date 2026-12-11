# Historical runtime verification

Source: user-supplied Stage 00.2 and 00.4 evidence. These checks were performed earlier and were not rerun during steps 00.5–00.7.

| Check | Reported outcome |
|---|---|
| Environment | Node.js v24.11.1, npm 11.7.0, Git 2.55.0.windows.5, React 18.2.0 and React Scripts 5.0.1. |
| Dependencies | Existing installed versions matched the original lockfile. Fresh npm ci remains unverified. |
| Development server and visible browser | Compiled and rendered “hello there”. Binding to host loopback resolved the initial browser-to-sandbox timeout. |
| Production build | Succeeded on starter. |
| Jest | Runner completed with zero tests discovered. Application behavior had no automated coverage. |
| Audit | 9 low, 59 moderate, 35 high, 9 critical, 112 total. Dependency findings only. Application exploitability has not been established. |
| Repository | Original working tree reportedly remained clean. |

Outstanding baseline findings include legacy ReactDOM.render, deprecated Node and webpack-dev-server APIs, outdated Browserslist data and missing HTML metadata. Compatibility after a fresh install and security remediation remain open.
