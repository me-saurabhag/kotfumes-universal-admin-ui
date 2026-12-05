# JavaScript Architecture Audit

**Audit baseline:** `main` at `e04ddbee93b75d6b7b2c2a6432dca60c2df2bf26`  
**Audit branch:** `refactor/class-based-js-architecture`  
**Scope:** JavaScript files in `packages/core`, `apps/demo-admin`, test files, and build/test configuration.

## 1. Architecture decision to enforce

The application and Core runtime should use ES modules and JavaScript classes as the primary organization model.

- Reusable behavior belongs in an instance method or static method of a clearly named class.
- Page rendering belongs to a Page/Renderer class; a class must not be only a wrapper around a top-level renderer function.
- DOM construction belongs to a reusable DOM builder class or a focused component class.
- API transport behavior belongs to `ApiClient`; application-specific response mapping belongs to a Host Application service/mapper class.
- Configuration values, immutable lookup tables, and module imports/exports may remain at module scope.
- Inline callbacks passed to event listeners, array methods, Promise APIs, and public framework callback contracts are valid when they are local to the owning method. The rule is against independent, reusable top-level helper functions—not against JavaScript callback syntax itself.
- Avoid creating classes solely to wrap one trivial expression. Group related behavior into cohesive classes and keep the Core/Application boundary intact.

## 2. Findings confirmed in the baseline

| File | Finding | Recommended ownership |
|---|---|---|
| `apps/demo-admin/src/pages/auth/login.js` | Top-level `spriteIcon`, `element`, `appendSvg`, and `renderLoginPage`; `LoginPage` is only a wrapper around the renderer. | Move rendering into `LoginPage.render()`; shared element/SVG creation into Core `DomBuilder`; remove unused/unsafe SVG-string parsing helper after checking callers. |
| `apps/demo-admin/src/pages/auth/auth-page-renderer.js` | Top-level `node`, `safeAssetUrl`, `mergeConfig`, `appendBrand`, `addTextField`, `addCountryField`, `applyColors`, and `renderAuthPage`. | `AuthPageRenderer` instance methods; Register/Forgot Password page classes should call the renderer instance. |
| `apps/demo-admin/src/pages/components-playground.js` | Top-level DOM helper, card renderers, markup factories, and exported page renderer. | `ComponentsPlayground` methods and instance-owned component-card state. |
| `apps/demo-admin/src/pages/auth/login-controller.js` | Top-level feedback, redirect-validation, and browser-geolocation helpers. | Static/instance methods on `LoginController`, or Core `LocationManager` if the behavior is truly shared. |
| `apps/demo-admin/src/services/auth/auth.mapper.js` | Exported `mapLoginResponse()` function. | `AuthResponseMapper.mapLoginResponse()`; keep backend-specific mapping in Demo Admin, never Core. |
| `packages/core/src/api/api-client.js` | Top-level `isFormData`, `isBlob`, `buildQuery`, and exported `configureApiClient()`. | Private/static methods on `ApiClient`; expose configuration through the client class/public Core API without duplicating state. |
| `packages/core/src/components/date-picker.js` | Top-level `pad`, `toISO`, `parseISO`, `formatDate`, and `parseDisplay`. | Static methods on `DatePicker` or a cohesive date-value class; keep date-format behavior testable. |
| `packages/core/src/components/status-dialog.js` | Top-level `makeIcon()`. | Private static method on `StatusDialog`; icon definitions may remain immutable module constants. |

## 3. Existing good patterns

The baseline already has several class-oriented modules, including:

- `ApiClient`, `ApiResponse`, and `ApiClientError`
- Core UI classes such as `DatePicker`, `OtpManager`, `PinInput`, `StatusDialog`, `Toast`, `Loader`, and `FieldError`
- Core page and utility classes such as `BasePage`, `LocationAwarePage`, `LocationManager`, `Validation`, and `ViewBinding`
- Demo page/controller/service classes such as `LoginController`, `RegisterPage`, `ForgotPasswordPage`, `AuthFormController`, and `AuthService`

These should be reviewed for responsibility, lifecycle cleanup, and public API consistency, not rewritten merely for the sake of rewriting.

## 4. Security and maintainability checks

- Keep DOM insertion based on `createElement`, `textContent`, attributes, and `replaceChildren` for untrusted/dynamic content.
- Review all `innerHTML`, `outerHTML`, `insertAdjacentHTML`, and dynamic-code execution sinks. The Login helper `appendSvg()` parses a markup string using `template.innerHTML`; confirm whether it has callers, then remove or replace it with safe DOM construction.
- Validate external asset/redirect URLs with an allow-list policy.
- Ensure event listeners and timers are cleaned up by `destroy()`/AbortController.
- Avoid accessing Bootstrap private instance fields where a public API or configuration-time option can be used.
- Keep authentication response mapping and backend assumptions in the Demo Application, not Core.
- Keep the existing Login UI and its visual behavior unchanged during refactoring.

## 5. Refactor sequence

1. Add a shared Core `DomBuilder` class and tests.
2. Convert Login renderer/helpers into `LoginPage` methods; preserve current markup, variants, CSS hooks, and exports used by the app.
3. Convert the shared auth renderer into `AuthPageRenderer`; update Register and Forgot Password pages and tests.
4. Convert LoginController helpers to class methods; use the Core location service only if its behavior and contract match.
5. Convert playground page rendering to `ComponentsPlayground` and keep all demo-only behavior in the Demo app.
6. Convert API helper functions and configuration entry point into cohesive `ApiClient` methods/static API; preserve singleton compatibility where needed.
7. Convert DatePicker parsing/formatting helpers and StatusDialog icon factory to class methods.
8. Convert the response mapper into a Demo-side mapper class.
9. Run unit tests, Core build, Demo build, and browser tests; review the visual Login and auth variants before merge.
10. Add an ESLint/static architecture check (without adding unnecessary runtime dependencies) that flags top-level named function declarations and unapproved top-level arrow helpers in production runtime files.

## 6. Validation status

This is an audit/planning document, not a completed refactor. No changes are intended for `main`. The separate branch is based on the audit baseline above. A refactor is not ready to merge until all affected tests/builds pass and the Login/auth pages have been visually checked.
