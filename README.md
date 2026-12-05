# Universal Admin UI

A lightweight, backend-independent Admin Application Platform built with Vanilla JavaScript (ES Modules), Bootstrap 5.3, Vite, and npm Workspaces.

## Status

Architecture decision alignment is in progress on the `architecture/decision-alignment` branch. The agreed Component, Page, Behaviour, Registry and Router lifecycle contracts are documented before implementation proceeds module by module.

## Products

- **Admin UI Core:** reusable framework engine, components, router, state, API, auth, theme, storage, and utilities. No application-specific pages or business logic.
- **Demo Admin Application:** independent consumer of Core through its public APIs.

## Technology

HTML5, CSS3, Vanilla JavaScript, Bootstrap 5.3, Vite, Fetch API, Browser History API, JSON, Vitest, and Playwright. No React, Vue, Angular, jQuery, Tailwind, Redux, or mandatory TypeScript.

## Architecture references

- [Architecture overview](docs/architecture/overview.md)
- [Agreed architecture decisions and implementation contracts](docs/architecture/decisions.md)
- [Phase 1 — Project Foundation](docs/development/phase-1-foundation.md)
- [Phase 1 — Foundation Audit](docs/development/phase-1-audit.md)

## Development phases

1. Project Foundation
2. Core Component Engine
3. Router and State Manager
4. API Client and Authentication
5. Theme and Layout
6. Basic UI Components
7. Advanced Components
8. Demo Admin Application
9. Laravel and Go API Integrations
10. Testing, Documentation, and Release
