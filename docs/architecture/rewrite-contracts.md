# Universal Admin UI — Rewrite Architecture

This rewrite implements the accepted architecture decisions in the project reference document.

## Public Core surface

- `AdminUI` is the host application's facade.
- `AdminUI.component(name, ComponentClass)` registers a reusable Component class.
- `AdminUI.create(name, props, context)` creates a fresh Component instance.
- `AdminUI.router.register({ path, page, behaviour, meta })` registers a route.
- `AdminUI.start()` starts Browser History navigation; `AdminUI.destroy()` stops it.

## Component ownership

A reusable Component extends `UIComponent` and implements `render()`. It may implement `update(nextProps)`; every instance owns its event AbortController and must clean up in `destroy()`. A Page/parent Component owns and destroys its child component instances.

## Page and Behaviour

Page constructor receives a Page Context and its `render()` returns one DOM Element. It may implement `getElement(id)`, `update(context)`, and `destroy()`.

Behaviour constructor receives `(page, context)`; `mount()` starts page-specific interactions and `destroy()` cleans only its own resources. The Page owns structure and DOM; Behaviour owns page-specific interactions and application calls.

## Router lifecycle

1. Resolve URL and route parameters.
2. Destroy previous Behaviour, then previous Page and owned child components.
3. Instantiate Page and Behaviour.
4. Call Page `render()`.
5. Attach the returned root element to the app root.
6. Call Behaviour `mount()`.
7. Push/replace Browser History state.

The Router cancels a stale in-flight navigation and cleans partially constructed instances on errors. Each navigation receives its own AbortSignal.

## Bootstrap

Pages may use Bootstrap 5.3 Grid and utility classes directly. For four responsive statistic cards use `row g-3` and `col-12 col-sm-6 col-lg-3`; Core supplies the reusable card component, while the Page owns the column arrangement.

## Migration note

The Login, Register, Forgot Password and Components Playground pages are temporarily adapted to the new Router through Page/Behaviour classes. This preserves the existing auth UI and behavior while migration continues. The legacy auth renderers and playground are not yet fully decomposed into Core Components. Do not treat this adapter layer as the final componentized auth implementation.
