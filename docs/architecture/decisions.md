# Universal Admin UI — Architecture Decisions

This document records the agreed implementation contracts from the project Architecture Decisions reference. It supplements the original project vision; it does not silently finalize the still-open API details listed at the end.

## 1. Technology and composition

- HTML5, CSS3, Vanilla JavaScript ES Modules, Bootstrap 5.3, Vite, Fetch API, Browser History API and JSON.
- No React, Vue, Angular, jQuery, Tailwind, Redux, mandatory TypeScript, or unnecessary dependencies.
- Page classes compose their DOM using native DOM APIs and Bootstrap classes.
- Bootstrap's `container`, `row`, `col-*`, `g-*` and utility classes are used directly. Core will not create a competing grid/layout system.
- The page author owns page composition and business-specific layout.

## 2. Class-based architecture

All principal framework and application units are Classes: reusable UI Components, Pages, Page Behaviours/Controllers, Services, Core Modules, Router/Lifecycle Modules and Utility Helpers.

Do not export standalone helper functions. Put reusable operations in class methods; use `static` methods when instance state is unnecessary. Module-level constants and plain configuration data are allowed.

## 3. Reusable Component contract

Each reusable UI Component is a Class with this contract:

- `constructor(props = {}, context = {})`
- `render()`: creates and returns a native DOM Element, not an HTML string.
- `update(nextProps = {})`: optional; updates the existing DOM rather than creating duplicate DOM.
- `destroy()`: removes listeners, subscriptions and other resources owned by the instance.

Components own their child Component instances and destroy them. Props are passed as an object. Event callbacks are function references, never strings to be evaluated. A supplied `id` is applied to the component's DOM element; developers are responsible for document-wide ID uniqueness.

Untrusted text must be inserted with safe DOM APIs such as `textContent`; do not render untrusted data through `innerHTML`.

## 4. Component Registry and Core facade

The Registry stores Component Classes, not instances.

```js
AdminUI.component("button", UIButton);
AdminUI.component("card", UICard);

const button = AdminUI.create("button", {
  id: "save-user-btn",
  label: "Save User"
});

const buttonElement = button.render();
```

Each `create()` call returns a new instance. Duplicate registration and unknown component names must raise clear errors; registration must not silently overwrite an existing class. The Registry does not own Page-specific lifecycle or business logic.

The facade method names and behaviours above are agreed; detailed validation and error class names may be finalized during implementation without changing these semantics.

## 5. Page UI and Page Behaviour

Each Consumer Application Page is split into two Classes/files.

### Page UI Class

- `constructor(context)`
- `render()`: creates and returns the Page root DOM Element.
- `getElement(id)`: searches within the Page root and returns the Element or `null`.
- `update(context)`: optional UI update.
- `destroy()`: cleans up Page-owned resources and child Component instances.

The Page UI Class owns structure, DOM and UI composition only.

### Page Behaviour Class

- `constructor(page, context)`
- `mount()`: runs after the Page root has been attached; registers events and starts Page behaviour.
- `update(context)`: optional behaviour update.
- `destroy()`: cancels its listeners, subscriptions, pending requests and other owned resources.

Behaviour does not create the Page's DOM. It accesses elements through the Page instance's `getElement()` or `elements` map, not global `document.querySelector()`. Application-specific endpoints, data mapping and business logic stay in the Consumer Application. Services and the API client are injected through Context.

## 6. Page Context

The Router supplies a limited Context for each navigation. It may include:

- `root`: application root element.
- `components`: Component Registry/Factory access.
- `services`: Consumer-injected services such as API clients.
- `route`: matched route and parameters.
- `signal`: navigation/Page lifetime cancellation signal.

Only required dependencies should be exposed.

## 7. Router and lifecycle contract

Routes are registered as configuration objects:

```js
AdminUI.router.register({
  path: "/admin/users",
  page: UsersPage,
  behaviour: UsersBehaviour
});
```

- `path` and `page` are required; `behaviour` is optional.
- Every navigation creates a new Page and Behaviour instance.
- Router owns lifecycle orchestration and Browser History integration; it does not own Page business logic.
- Only one Page/Behaviour pair is active at a time.
- Route parameters and query string are exposed through route Context.
- A newer navigation cancels pending work from an older navigation.
- Errors during render or mount trigger cleanup of partially-created instances and are passed to the framework error handler.

Successful navigation order:

1. Resolve the target route.
2. Destroy the old Behaviour.
3. Destroy the old Page and its child Components.
4. Create the new Page and Behaviour instances.
5. Call the new Page's `render()`.
6. Attach the returned root element to the application root.
7. Call the new Behaviour's `mount()`.

Cleanup is idempotent. Every listener, subscription, timer, observer and pending request has a clear owner. Per-Page cleanup must never destroy resources belonging to another Page.

## 8. Core and Consumer boundary

- **Admin UI Core** contains reusable Components, Registry/Component Engine, Router, Lifecycle and general framework infrastructure.
- **Consumer Application** contains Page UI Classes, Page Behaviour Classes, routes, application-specific layouts/components, services, API endpoints, data mapping and business rules.
- Demo Admin consumes Core through its public exports only, like an external developer.
- Core must not import Demo Admin or contain Demo-specific Page names, endpoint paths or business rules.

## 9. DomBuilder decision

Do not build DomBuilder as a major foundational module now. First implement real reusable Components and the Component Engine. A small Class-based DOM utility may be introduced later only when repeated component implementation demonstrates a concrete need. Its scope and API remain undecided.

## 10. Decisions still open

The following details require separate integration/API design and must not be invented during implementation:

- Exact Core initialization/configuration API beyond the agreed facade semantics.
- State Manager method signatures and subscription semantics.
- API Client options and normalized transport contract details.
- Auth UI backend endpoints, payloads, response mapping, token/session policy and authorization integration.
- Exact Error Classes and error reporting signatures.
- Detailed Route Guard and Permission policy.
- Utility Class naming and organization standards.

Implement in small modules, explain the module before coding, test important behaviour, update documentation and changelog, and discuss any proposed change to an agreed contract before applying it.
