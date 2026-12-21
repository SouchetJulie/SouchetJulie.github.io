# souchetjulie.github.io

[![CI/CD](https://github.com/SouchetJulie/SouchetJulie.github.io/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/SouchetJulie/SouchetJulie.github.io/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/SouchetJulie/SouchetJulie.github.io/badge)](https://scorecard.dev/viewer/?uri=github.com/SouchetJulie/SouchetJulie.github.io)

My portfolio: a static single-page app, bilingual (French / English), deployed to GitHub Pages.

The career section is drawn as a CI pipeline. Each chapter of my career is a stage you can open to read the details.

## Stack

| Concern                    | Choice                                                                                                                                                                    |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| UI                         | React 19, TypeScript, CSS Modules (no UI library)                                                                                                                         |
| Build                      | Vite                                                                                                                                                                      |
| Lint & format              | Biome                                                                                                                                                                     |
| Unit tests                 | Vitest, Testing Library, coverage thresholds                                                                                                                              |
| End-to-end & accessibility | Playwright, axe-core (Chromium, Firefox, WebKit; desktop and mobile; both languages)                                                                                      |
| Performance & SEO          | Lighthouse CI, with minimum scores enforced                                                                                                                               |
| Dead code                  | Knip                                                                                                                                                                      |
| Links                      | lychee (internal on every build, external weekly)                                                                                                                         |
| Git hooks                  | Lefthook                                                                                                                                                                  |
| CI/CD                      | GitHub Actions, deployed to GitHub Pages                                                                                                                                  |
| Workflow security          | zizmor, actionlint, actions pinned by commit SHA                                                                                                                          |
| Code scanning              | CodeQL (JavaScript/TypeScript and Actions)                                                                                                                                |
| Supply chain               | Dependabot with cooldown (minor and patch updates auto-merged once checks pass), dependency review, pnpm release age, OpenSSF Scorecard, signed build provenance and SBOM |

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
check (Biome, tsc, Knip, Vitest + coverage) ─► build (links, SBOM, provenance) ─┬─► e2e (Playwright + axe) ─┬─► deploy (main only)
                                                                                └─► Lighthouse ─────────────┘
```

Pull requests run everything except the deployment and the attestation, plus a dependency review.

Alongside: CodeQL, zizmor and actionlint on workflow changes, OpenSSF Scorecard and an external link check every week.

The deployed files can be traced back to the commit that built them:

```sh
gh attestation verify dist/index.html --repo SouchetJulie/SouchetJulie.github.io
```

## Local development

Requires Node.js 26 and pnpm (the version is pinned in `package.json`).

```sh
pnpm install            # also installs the Git hooks
pnpm dev                # http://localhost:5173

pnpm check              # lint & format (CI mode)
pnpm typecheck
pnpm test               # unit tests
pnpm test:coverage      # unit tests with coverage thresholds
pnpm knip               # unused files, exports and dependencies
pnpm build && pnpm test:e2e
pnpm lhci               # Lighthouse, against dist/
```

The first end-to-end run needs the browsers and their system libraries: `pnpm exec playwright install --with-deps`.
