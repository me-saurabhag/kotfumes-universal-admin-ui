# Universal Admin UI

A lightweight, backend-independent Admin UI framework built with HTML5, CSS3, Vanilla JavaScript ES Modules, Bootstrap 5.3 and Vite.

## Architecture

- `packages/core` contains reusable UI Components, configurable Login/Register/Forgot Password UI Pages, Component Registry, Router, lifecycle/resource ownership, API transport and framework utilities.
- `apps/demo-admin` is a consumer application. It owns its Pages, Page Behaviours, backend-specific Services, routes and configuration.
- Page UI and Page Behaviour are separate Classes.
- Reusable Components are Class instances with `render()`, optional `update()`, and `destroy()`.
- Bootstrap 5.3 Grid classes are used directly in Page composition. The framework does not implement a second grid system.
- Native DOM APIs and `textContent` are preferred; untrusted strings are never inserted through `innerHTML`.

## Development

```bash
npm install
npm run dev
npm run build
npm run test:unit
npm run test:e2e
npm run check
```

## Routes in Demo Admin

- `/` and `/login` — existing Login UI
- `/register` — Registration UI
- `/forgot-password` — Password reset UI
- `/components` — Core component playground
- `/dashboard` — responsive dashboard with four Core Statistics Cards

## Architecture contract

See [Architecture Decisions](docs/architecture/overview.md) and [Class-based Page Architecture](docs/architecture/class-based-contracts.md).

The Login visual design is preserved during the architecture migration. Backend-specific authentication integration remains in the Demo Admin consumer application.
