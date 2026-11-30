# Phase 1 — Project Foundation

## Scope

Establish the repository and workspace foundation only. Do not implement the Component Engine, Router, State Manager, API Client, or Authentication Manager in this phase.

## Initial structure tasks

- [x] Create npm Workspaces root manifest.
- [x] Create separate Core and Demo Admin workspace manifests.
- [x] Add Core public entry placeholder.
- [x] Add Core and Demo style entry points.
- [x] Add Vite library build configuration for Core.
- [x] Add Demo Admin HTML and JavaScript entry points.
- [x] Add initial architecture overview.
- [x] Add changelog and ignore rules.
- [ ] Install dependencies and generate/commit the npm lockfile (requires npm registry access).
- [ ] Verify workspace resolution after dependency installation.
- [ ] Run Core and Demo production builds.
- [x] Add Vitest configuration and a Core public-entry smoke test.
- [x] Add Playwright configuration and a Demo Admin startup smoke test.
- [ ] Review and approve public API contracts before Phase 2 implementation.

## Exit criteria

- npm workspaces install reproducibly from the committed lockfile.
- Core and Demo Admin build independently.
- Demo Admin resolves Core as a workspace dependency.
- Baseline tests execute.
- Core/Application separation is documented and maintained.

## Notes

This scaffold is not a completed framework and does not claim to provide runtime routing, rendering, authentication, or API functionality.
