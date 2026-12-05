# Universal Admin UI — Architecture Overview

## 1. Product boundary

The repository contains two separate products:

- **Admin UI Core** (`packages/core`): reusable framework capabilities only.
- **Demo Admin** (`apps/demo-admin`): an independent Consumer Application using Core through its public API.

Core must not contain Demo pages, application navigation configuration, or business-specific services. Demo Admin must not reach into Core private source modules; it uses public exports only.

## 2. Runtime responsibility

The frontend owns initialization, routing, component rendering, UI state, layouts, forms, tables, dashboard widgets, authentication UI, API communication, themes and user interactions.

A backend provides REST APIs, authentication, database operations, business logic, authorization, file storage and server-side validation. The frontend remains backend-independent and must not assume Laravel- or Go-specific behaviour outside the agreed API contract.

## 3. Technology constraints

HTML5, CSS3, Vanilla JavaScript ES Modules, Bootstrap 5.3, Vite, npm Workspaces, Fetch API, Browser History API, JSON, Vitest and Playwright.

Do not introduce React, Next.js, Vue, Angular, Lit, Alpine.js, jQuery, Redux, Tailwind CSS, mandatory TypeScript or unnecessary dependencies.

Bootstrap 5.3 is the primary CSS framework. Page Classes use Bootstrap Grid and utility classes directly (`container`, `row`, `col-*`, `g-*`). Core will not create its own grid system.

## 4. Class-based architecture

All principal units are Classes: Components, Pages, Page Behaviours/Controllers, Services, Core Modules, Router/Lifecycle Modules and Utility Helpers. Do not export standalone helper functions. Use Class methods and static methods where appropriate; module-level constants and configuration data are allowed.

## 5. Agreed implementation contracts

The following contracts are recorded in [Architecture Decisions](./decisions.md):

- Component Class: `constructor(props, context)`, `render()` returning a native DOM Element, optional `update()`, and `destroy()`.
- Registry stores Component Classes; `AdminUI.component(name, Class)` registers and `AdminUI.create(name, props)` creates a fresh instance. Duplicate and unknown names raise errors.
- Every Page has a Page UI Class and a separate Page Behaviour Class.
- Page UI provides `render()`, `getElement(id)`, optional `update(context)`, and `destroy()`.
- Behaviour provides `mount()`, optional `update(context)`, and `destroy()`; it does not create Page DOM.
- Router registers route configuration objects with `path`, `page`, and optional `behaviour`.
- Router creates fresh Page/Behaviour instances and orchestrates Render → Attach → Mount. On departure it calls Behaviour Destroy before Page/child Component Destroy.
- Every Page/Component owns and cleans up its own listeners, subscriptions, requests and other resources.
- DomBuilder is not a foundational module at this stage.

## 6. Core module boundaries

| Module | Responsibility |
| --- | --- |
| core | Initialization, configuration and public facade |
| components | Registration, creation, DOM rendering, props and component lifecycle |
| router | History navigation, route matching, parameters and lifecycle orchestration |
| state | Lightweight observable state and subscriptions |
| events | Event registration, delegation, custom events and scoped cleanup |
| api | Fetch transport, request options, parsing, errors and cancellation |
| auth | Configurable session/authentication integration |
| theme | Framework-level theme tokens and application |
| storage | Explicitly scoped browser storage helpers |
| utilities | Small Class-based framework helpers |

These are module boundaries, not permission to implement every module at once. Follow the approved development phases.

## 7. Dependency direction

```text
Demo Admin Application
        |
        | imports Core public API only
        v
Admin UI Core
        |
        | Fetch API / Browser APIs
        v
Backend API (Laravel / Go / other)
```

Services, endpoint paths, Page-specific data mapping and business rules belong to the Consumer Application.

## 8. Security and performance constraints

- Prefer safe DOM APIs and text nodes for untrusted content.
- Do not put untrusted data into `innerHTML`; do not use `eval()` or arbitrary dynamic code execution.
- Support CSRF integration and secure request credentials.
- Prefer HttpOnly cookie sessions where appropriate; do not put sensitive auth tokens in localStorage.
- Frontend permissions are presentation only; backend authorization is mandatory.
- Validate uploads, audit dependencies, cancel obsolete requests, clean up listeners, lazy-load Pages and paginate large datasets server-side.

## 9. Decisions still open

Do not invent details for the following areas. Finalize them in their relevant design step while preserving the agreed contracts:

1. Core initialization/configuration details beyond the agreed public facade.
2. State Manager method signatures and subscription semantics.
3. API Client options and transport response contract details.
4. Auth backend endpoints, payload/response mapping, token/session policy and authorization integration.
5. Error Class names and error reporting API.
6. Detailed route guard and permission policy.
7. Utility Class naming and organization standards.

The source of truth for agreed Page, Behaviour, Component, Registry and Router contracts is [Architecture Decisions](./decisions.md).
