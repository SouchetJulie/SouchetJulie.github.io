# souchetjulie.github.io

My portfolio: a static single-page app, bilingual (French / English), deployed to GitHub Pages.

The career section is drawn as a CI pipeline. Each chapter of my career is a stage you can open to read the details.

## Stack

| Concern                    | Choice                                                    |
| -------------------------- | --------------------------------------------------------- |
| UI                         | React 19, TypeScript, CSS Modules (no UI library)         |
| Build                      | Vite                                                      |
| Lint & format              | Biome                                                     |
| Unit tests                 | Vitest, Testing Library                                   |
| End-to-end & accessibility | Playwright, axe-core (desktop and mobile, both languages) |
| Performance & SEO          | Lighthouse CI, with minimum scores enforced               |
| Git hooks                  | Lefthook                                                  |
| CI/CD                      | GitHub Actions, deployed to GitHub Pages                  |
| Dependency updates         | Dependabot                                                |

## Content is data

All the text lives in typed files under [`src/content/`](src/content/), each entry in both languages. Components only render it, and a unit test fails if a translation is missing.

The same content also generates the README of my [GitHub profile](https://github.com/SouchetJulie), so there is a single source of truth:

```sh
pnpm readme              # print the French README
pnpm readme --lang en    # print the English one
```

On every push to `main` that touches the content, the `Sync profile README` workflow regenerates it and pushes it to the profile repository, but only if something changed.

## Pipeline

```text
check (Biome, tsc, Vitest) ─► build ─┬─► e2e (Playwright + axe) ─┬─► deploy (main only)
                                     └─► Lighthouse ─────────────┘
```

Pull requests run everything except the deployment.

## Local development

Requires Node.js 26 and pnpm (the version is pinned in `package.json`).

```sh
pnpm install            # also installs the Git hooks
pnpm dev                # http://localhost:5173

pnpm check              # lint & format (CI mode)
pnpm typecheck
pnpm test               # unit tests
pnpm build && pnpm test:e2e
pnpm lhci               # Lighthouse, against dist/
```

The first end-to-end run needs a browser: `pnpm exec playwright install chromium`.

## Setup notes

- **Pages:** in the repository settings, _Pages → Source_ must be set to **GitHub Actions**.
- **Profile README sync:** create a fine-grained token restricted to `SouchetJulie/SouchetJulie` with _Contents: read and write_, and save it as the `PROFILE_REPO_TOKEN` secret. Without it, the workflow skips the sync with a warning.
- **Custom domain:** set it in _Pages → Custom domain_, then update `siteUrl` in [`src/content/profile.ts`](src/content/profile.ts).
