# Universal Admin UI — Class-Based Architecture Contracts

This document records the implementation contract for the class-based rewrite and follows the project's Architecture Decisions source.

## Product boundaries
- `packages/core` contains reusable Components, Component Registry, Router, lifecycle/resource primitives, and backend-independent infrastructure.
- `apps/demo-admin` is a consumer application. It owns application Pages, Page Behaviour, backend endpoints, response mapping, configuration, and business rules.
- Core must not import Demo Admin modules or contain Demo-specific routes/endpoints.

## Component contract
A reusable UI component is a class with `constructor(props = {}, context = {})`, `render()`, optional `update(nextProps = {})`, and idempotent `destroy()`. Render returns a DOM Element, not an HTML string. Components use native DOM APIs and `textContent`; untrusted strings are not inserted with `innerHTML`. Callback props are function references. Components do not own Page-specific business logic.

## Component registry and facade
`ComponentRegistry` stores Component Classes, not instances. Each `create(name, props, context)` returns a fresh instance. Duplicate registrations and unknown names throw explicit errors.

```js
const admin = new AdminUI({ root, services, onError });
admin.component("button", UIButton);
admin.router.register({ path: "/admin/users", page: UsersPage, behaviour: UsersBehaviour });
admin.start();
```

The facade exposes `component()`, `create()`, `start()`, and `destroy()`. The Registry and Router are available through `admin.components` and `admin.router`.

## Page and Behaviour contract
A Page class has `constructor(context)`, `render()`, optional `getElement(id)`, optional `update(context)`, and `destroy()`. Page Behaviour is a separate class/file with `constructor(page, context)`, `mount()`, optional `update(context)`, and `destroy()`.

Page UI does not perform API/business operations. Behaviour receives host application services through Page Context.

## Page Context
The Router provides a per-navigation Context containing:
- `root`: application root DOM Element.
- `components`: Component Registry.
- `services`: host-application injected services.
- `route`: matched path, URL, route params, query values, and metadata.
- `signal`: navigation lifetime AbortSignal.

Only required dependencies should be injected. Core does not assume the host application's API schema.

## Router lifecycle
The Router owns one active Page/Behaviour pair. On navigation it resolves the route; destroys the old Behaviour; destroys the old Page and child Components; creates new instances; calls Page `render()`; attaches the returned Element; then calls Behaviour `mount()`. Programmatic navigation updates browser history.

The Router supports same-origin links, History API navigation, route parameters, query values, and cancellation of stale navigations. If rendering or mounting fails, partial instances are cleaned up and the configured error handler is called.

## Resource ownership
Every listener, subscription, timer, observer, and pending request has one owner. The owner releases it in `destroy()`. Per-instance AbortControllers/EventScopes are preferred; a Page must never globally destroy listeners owned by other Pages. Cleanup must be safe to call more than once.

## Bootstrap layout
Pages may use Bootstrap 5.3 Grid and utility classes directly. The Framework does not implement a second Grid system. The Page owns row/column arrangement; reusable card presentation belongs to a Core Component.

For four responsive statistic cards, use `row g-3` with columns such as `col-12 col-sm-6 col-lg-3`.

## Current Core building blocks
- `UIComponent`, `ComponentRegistry`
- Configurable Core `LoginPage`, `RegisterPage`, `ForgotPasswordPage`, and shared `AuthPageRenderer`
- `UIButton`, `UICard`, `UITextInput`, `UIStatCard`
- `EventScope`, `Router`, `AdminUI`

The Demo Admin demonstrates the API through Login, Register, Forgot Password, Component Playground, and Dashboard routes.

## Integration topics intentionally separate
- Auth endpoints, request payloads, response mapping, token/session storage, and authorization policy.
- Detailed error taxonomy/reporting.
- Route guard and permission policy.
- Utility naming and organization conventions.
