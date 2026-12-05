# Phase 1 — Project Foundation

## Scope

Establish and verify the repository/workspace foundation only. Do not implement the Component Engine, Router, State Manager, API Client or Authentication Manager as Phase 1 work. Their agreed architectural contracts are documented separately and will be implemented in their planned phases.

## Foundation checklist

- [x] Create npm Workspaces root manifest.
- [x] Create separate Core and Demo Admin workspace manifests.
- [x] Add Core public entry placeholder.
- [x] Add Core and Demo style entry points.
- [x] Add Vite library build configuration for Core.
- [x] Add Demo Admin HTML and JavaScript entry points.
- [x] Add initial architecture overview and agreed architecture decisions.
- [x] Add changelog and ignore rules.
- [x] Add Vitest configuration and Core public-entry smoke test.
- [x] Add Playwright configuration and Demo Admin startup smoke test.
- [x] Make the root `npm run check` execute Core/Demo builds, unit tests and browser E2E tests.
- [x] Add GitHub Actions CI workflow for install, build, unit tests and browser E2E tests.
- [ ] Generate and commit `package-lock.json` from a successful npm dependency resolution.
- [ ] Run `npm ci` from a clean checkout.
- [ ] Run `npm run check` successfully in CI.
- [ ] Confirm generated Core and Demo production artifacts are produced as expected.
- [ ] Review and approve the remaining Core initialization, State Manager, API Client and Auth integration contracts before implementing those modules.

## Verification commands

From a clean checkout with Node.js 22 and npm 10:

```bash
npm ci
npx playwright install --with-deps chromium
npm run check
```

For local development, `npm run dev` starts Demo Admin. The production verification command is `npm run build`.

## Exit criteria

- npm workspaces install reproducibly from the committed lockfile using `npm ci`.
- Core and Demo Admin build independently.
- Demo Admin resolves Core as a workspace dependency.
- Unit tests execute successfully.
- Playwright browser tests execute successfully in CI.
- Core/Application separation is documented and maintained.
- The agreed architecture contracts are documented and no implementation contradicts them.

## Current verification status

The repository has the workspace manifests, build/test configurations and test files. The root check command and CI workflow are configured to run the complete verification suite.

The lockfile and successful clean-install/build/test results remain outstanding. They must not be marked complete until dependency installation and CI have actually succeeded. The current editing environment cannot resolve GitHub/npm network hosts, so it cannot generate the lockfile or execute the remote CI workflow.

## Notes

This scaffold is not a completed framework and does not claim to provide a complete runtime Router, Component Engine, State Manager, Authentication Manager or API integration. Implement each module in its planned phase, one module at a time.
