# Phase 1 Foundation — Audit and Preparation

Branch: `architecture/decision-alignment`

## Existing foundation confirmed from repository files

- Root npm workspace manifest includes `packages/*` and `apps/*`.
- Core and Demo Admin have separate package manifests.
- Core exposes a public entry at `packages/core/src/index.js`.
- Core has a Vite library build configuration.
- Demo Admin has an HTML shell and Vite application entry.
- Vitest uses jsdom and includes repository unit tests.
- Playwright is configured to start Demo Admin and run a Chromium smoke test.
- `npm run build` already sequences the Core and Demo builds.
- `npm run test:unit` and `npm run test:e2e` already exist.

## Gaps found

1. No `package-lock.json` was present in the branch tree.
2. No GitHub Actions workflow was present in the branch tree.
3. Root `npm run check` originally ran build and unit tests but omitted E2E tests.
4. Foundation checklist did not distinguish configured checks from checks that had actually passed.

## Preparation applied

- Root `check` script now runs Core and Demo builds, unit tests, and Playwright E2E tests in sequence.
- Corrected the E2E smoke test to assert the actual configured `Sign In` document title and attached application root.
- Added a GitHub Actions workflow to install dependencies, install Chromium, and run `npm run check` on pushes and pull requests.
- Updated the Phase 1 checklist with clean-install and verification commands.
- Explicitly recorded the outstanding lockfile and actual test/build verification.

## Verification limitations

This environment reports Node.js 22.16.0, npm 10.9.2 and Git 2.47.3. A direct Git clone attempt failed because `github.com` could not be resolved. Consequently npm registry resolution, lockfile generation, dependency installation, production builds, and browser/unit test execution could not be performed here.

No successful build or test result is claimed. The CI workflow is committed as a verification mechanism, but its green run must be confirmed from GitHub Actions.

## Exit criteria remaining

- Commit a generated `package-lock.json`.
- Run `npm ci` from a clean checkout.
- Confirm `npm run check` passes in GitHub Actions.
- Confirm Core and Demo production artifacts are generated.
