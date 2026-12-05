# Demo Admin Login Integration

## Responsibility boundary

- `pages/auth/login.js` exports the `LoginPage` class. Its existing V1–V5 markup and CSS hooks are retained.
- `pages/auth/login-controller.js` exports `LoginController`, which owns form submission, browser geolocation, loading, feedback, navigation and listener cleanup.
- `services/auth/auth.service.js` exports `AuthService`, which owns this Host Application's authentication HTTP calls.
- `services/auth/auth.mapper.js` exports the `AuthResponseMapper` class. Its static methods interpret this Host Application's sample backend response; Core never imports it.
- `packages/core/src/api/api-client.js` performs HTTP transport only and returns `{ httpStatus, response }`.

The Login Page does not call an external API. The Login Controller does not import the Core API Client. Framework Core does not interpret backend-specific response fields.

## Router integration

The Demo Admin registers Login Page and Behaviour Classes with the Core Router:

```javascript
admin.router.register({
  path: "/login",
  page: LoginRoutePage,
  behaviour: LoginRouteBehaviour,
});
```

Router creates the Page and Behaviour instances, attaches the rendered Page Element, calls `mount()`, and destroys Behaviour before Page when navigating away. The route adapter preserves the existing Login UI while integrating its controller with the agreed lifecycle.

## Login request flow

1. The user submits the form.
2. `LoginController` validates the HTML form and obtains browser coordinates.
3. `LoginController` calls `AuthService.login(credentials)`.
4. `AuthService` calls the Core `apiClient.post()`.
5. Core ApiClient returns the HTTP status and original parsed response body.
6. `AuthResponseMapper.mapLoginResponse()` converts the Host Application's backend response into its normalized login result.
7. `LoginController` reacts to that Host Application result.

## Backend-managed authentication

The selected strategy is `strategy: "backend"`. Universal Admin UI does not impose a Cookie or Bearer Token contract. The Host Application adapts the request and response to the connected backend.

For the current cross-origin integration, `credentials: "include"` remains an application-level request setting. This does not prove that the backend uses cookie authentication. If the backend requires a different mechanism, update the Host Application's `auth.config.js` and `AuthService` only after confirming its contract.

## Backend response mapping

The current `AuthResponseMapper` demonstrates a sample response shape; it is not a confirmed backend contract. Replace the mapping only after the actual backend response format is known. Do not move this interpretation into Framework Core.

## OTP extension point

When the mapper returns `type: "otp"`, LoginController dispatches a bubbling `admin-ui:otp-required` CustomEvent from the rendered Login Page. The Host Application can listen for this event and open its OTP UI. OTP verification and resend endpoints are not guessed or implemented until the backend contract is supplied.

## Important notes

- Password values are not trimmed.
- Browser coordinates are required by the supplied backend validation rules.
- `geoLocation` is sent as the literal string `"NA"`.
- Redirect URLs are restricted to the current origin.
- The real backend response shape and authentication/session mechanism still need confirmation.
