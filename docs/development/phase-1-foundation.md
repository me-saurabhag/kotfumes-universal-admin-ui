# Phase 1 — Project Foundation

## Scope

Establish and verify the repository/workspace foundation only. Do not implement the Component Engine, Router, State Manager, API Client or Authentication Manager as Phase 1 work. Their agreed architectural contracts are documented separately and will be implemented in their planned phases.

## Initial structure tasks

- [x] Create npm Workspaces root manifest.
- [x] Create separate Core and Demo Admin workspace manifests.
- [x] Add Core public entry placeholder.
- [x] Add Core and Demo style entry points.
- [x] Add Vite library build configuration for Core.
- [x] Add Demo Admin HTML and JavaScript entry points.
- [x] Add initial architecture overview.
- [x] Add changelog and ignore rules.
- [x] Record the agreed Class-based Component, Page, Behaviour, Registry and Router lifecycle contracts.
- [ ] Install dependencies and generate/commit the npm lockfile (requires npm registry access).
- [ ] Verify workspace resolution after dependency installation.
- [ ] Run Core and Demo production builds.
- [x] Add Vitest configuration and a Core public-entry smoke test.
- [x] Add Playwright configuration and a Demo Admin startup smoke test.
- [ ] Review and approve the remaining Core initialization, State Manager, API Client and Auth integration contracts before implementing those modules.

## Exit criteria

- npm workspaces install reproducibly from the committed lockfile.
- Core and Demo Admin build independently.
- Demo Admin resolves Core as a workspace dependency.
- Baseline tests execute.
- Core/Application separation is documented and maintained.
- The agreed architecture contracts are documented and no implementation contradicts them.

## Notes

This scaffold is not a completed framework and does not claim to provide a complete runtime Router, Component Engine, State Manager, Authentication Manager or API integration. Implement each module in its planned phase, one module at a time.
