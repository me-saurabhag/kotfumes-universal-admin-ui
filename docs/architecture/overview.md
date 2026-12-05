# Universal Admin UI — Architecture Overview

## 1. Product boundary

The repository contains two separate products:

- **Admin UI Core** (`packages/core`): reusable framework capabilities only.
- **Demo Admin** (`apps/demo-admin`): an example application consuming Core through its public API.

Core must not contain demo pages, application navigation configuration, or business-specific services. Demo Admin must not reach into Core's private source modules; it should use public exports only.

## 2. Runtime responsibility

The frontend owns initialization, routing, component rendering, UI state, layouts, forms, tables, dashboard widgets, authentication UI, API communication, themes, and user interactions.

A backend provides REST APIs, authentication, database operations, business logic, authorization, file storage, and server-side validation. The frontend must not assume Laravel- or Go-specific behavior outside the agreed API contract.

## 3. Technology constraints

HTML5, CSS3, Vanilla JavaScript ES Modules, Bootstrap 5.3, Vite, npm Workspaces, Fetch API, Browser History API, JSON, Vitest, and Playwright.

Do not introduce React, Next.js, Vue, Angular, Lit, Alpine.js, jQuery, Redux, Tailwind CSS, or mandatory TypeScript. Add dependencies only when justified and reviewed.

## 4. Core module boundaries

| Module | Responsibility |
| --- | --- |
| core | Initialization, configuration, public API, module lifecycle |
| components | Registration, rendering, props, lifecycle, safe DOM behavior |
| router | History navigation, route matching, guards, lazy loading |
| state | Lightweight observable state and subscriptions |
| events | Event registration, delegation, custom events, cleanup |
| api | Fetch wrapper, request options, parsing, errors, cancellation |
| auth | Session state and configurable authentication integration |
| theme | Framework-level theme tokens and theme application |
| storage | Explicitly scoped browser storage helpers |
| utilities | Small framework-independent helpers |

These are boundaries, not permission to implement every module in the foundation commit. Each module will be implemented in its planned phase.

## 5. Dependency direction

```text
Demo Admin Application
        |
        | imports public API only
        v
Admin UI Core
        |
        | Fetch API / Browser APIs
        v
Backend API (Laravel / Go / other)
```

Core must not import files from Demo Admin. Backend responses must follow the documented API contract.

## 6. Security and performance constraints

- Prefer safe DOM APIs and text nodes for untrusted content.
- Avoid untrusted data in `innerHTML`; do not use `eval()` or arbitrary dynamic code execution.
- Support CSRF integration and secure request credentials.
- Prefer HttpOnly cookie sessions where appropriate; do not put sensitive auth tokens in localStorage.
- Treat frontend permissions as presentation only; backend authorization is mandatory.
- Validate uploads, audit dependencies, cancel obsolete requests, clean up listeners, lazy-load pages, and paginate large datasets server-side.

## 7. Implemented foundation and remaining design

The accepted Component, Page, Behaviour, Router and cleanup contracts are recorded in [Universal-Admin-UI-Architecture-Decisions.txt](./Universal-Admin-UI-Architecture-Decisions.txt).

The first implementation slice now includes:
- AdminUI public facade and class-based Component Registry.
- UIComponent, Button, Card, Text Input and Statistics Card classes.
- Per-instance EventScope.
- Router registration, dynamic path parameters, query context, History API integration and Page/Behaviour lifecycle.
- Demo Admin route registration through the Core facade.
- A responsive Dashboard Page composed from Core Statistics Cards and native Bootstrap Grid classes.

The following remain later integration work:
- Observable State API and subscription semantics.
- Authentication/session strategy and backend-specific response mapping.
- Route guards/authorization policy and a dedicated not-found page.
- Gradual replacement of transitional Login/Register/Forgot Password route adapters with direct Page/Behaviour implementations.
- Further separation of playground demo interactions into Behaviour classes where it improves ownership.
- Additional reusable form, table, pagination and navigation components.

The current rewrite has moved the legacy Login/Auth renderers, auth response mapper, API transport helpers, DatePicker helpers and Playground renderer into Classes. Playground widget instances are now owned and destroyed by the Playground Page. Existing Login markup and CSS remain unchanged.