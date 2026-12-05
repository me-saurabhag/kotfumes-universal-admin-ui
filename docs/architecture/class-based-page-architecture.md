# Class-based Page Architecture

This guide describes the first implementation slice. The full decision record is [Universal-Admin-UI-Architecture-Decisions.txt](./Universal-Admin-UI-Architecture-Decisions.txt).

## Public API

Demo Admin consumes Core through `@universal-admin-ui/core`:

```javascript
const admin = new AdminUI({
  root: document.querySelector("#app"),
  services: { appConfig, authService }
});

admin.router.register({
  path: "/dashboard",
  page: DashboardPage,
  behaviour: DashboardBehaviour
});

admin.start();
```

## Component contract

A reusable component is a class instance. Its initial `render()` returns a DOM Element, `update(nextProps)` updates the existing instance, and `destroy()` releases owned resources. The registry stores classes, never shared instances; each `create()` call creates an independent instance.

## Page and Behaviour separation

- A Page class owns its DOM structure and child Component instances.
- A Behaviour class owns Page-specific events, API work and interaction logic.
- Router injects `root`, `components`, `services`, `route` and a navigation `signal`.
- The Page exposes elements through `getElement(id)` or an `elements` map.

## Lifecycle

1. Resolve the route.
2. Destroy the old Behaviour, then the old Page and its child components.
3. Instantiate the new Page and call `render()`.
4. Attach the returned root Element to the application root.
5. Instantiate the Behaviour and call `mount()`.

On navigation failure, partially created instances are destroyed. Every Page/Behaviour/Component owns its own AbortController or EventScope.

## Bootstrap layout

The Page owns layout composition. Bootstrap 5.3 Grid classes are used directly; the framework does not implement a second grid system.

```javascript
row.className = "row g-3";
column.className = "col-12 col-sm-6 col-lg-3";
```

The Demo Dashboard demonstrates this with four Core `UIStatCard` instances.

## Rewrite status

Implemented:
- Core facade, Component Registry, base component class, Button, Card, Text Input and Statistics Card.
- Router with dynamic path parameters, query context, History API and lifecycle cleanup.
- Per-instance EventScope.
- Demo Admin route registration and separate Dashboard Page/Behaviour.
- Route adapters for existing Login, Register and Forgot Password UIs. Existing Login markup/CSS is retained.

Remaining:
- Convert all legacy exported render/helper functions to class methods.
- Replace compatibility wrappers with native Page classes.
- Complete cleanup for all playground widgets.
- Add further form/table/navigation components.
- Complete State, Auth Session, route guard and not-found designs.
- Run build, unit and browser tests in a local/CI environment.
