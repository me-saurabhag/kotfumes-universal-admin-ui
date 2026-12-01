# Demo Admin Login Integration

## Architecture and responsibility boundary

The Login Module uses JavaScript Classes where they provide a clear responsibility boundary.

- `pages/auth/login.js` exports `LoginPage`, which renders the existing Login UI. Its HTML structure, CSS classes, and V1–V5 variants are preserved.
- `pages/auth/login-controller.js` exports `LoginController`, which handles form submission, browser geolocation, loading, feedback, navigation, and listener cleanup.
- `services/auth/auth.service.js` exports `AuthService`, which owns this Host Application's authentication HTTP calls and response mapping.
- `services/auth/auth.mapper.js` remains a plain function because response mapping is a small stateless operation.
- `services/auth/auth.config.js` declares that the backend owns the authentication mechanism and configures the current request credentials mode.
- `packages/core/src/api/api-client.js` performs HTTP transport only and returns `{ httpStatus, response }`.

The Login Page does not call an external API. The Login Controller does not import the Core API Client. Framework Core does not interpret backend-specific response fields.

## Class usage

```js
const loginPage = new LoginPage(root, appConfig).render();
const authService = new AuthService();

new LoginController(loginPage, {
  authService,
  ...appConfig.auth.login,
}).initialize();
```

The classes are limited to objects with a lifecycle or a clear service/controller responsibility. Small stateless helpers and the response mapper remain ordinary functions.

## News Networks India login request

The Demo Admin Host Application currently sends a JSON POST request to:

- Base URL: `https://newsnetworksindia.com`
- Login endpoint: `/login`
- Full URL: `https://newsnetworksindia.com/login`

The request payload contains:

```json
{
  "email": "user@example.com",
  "password": "provided-by-user",
  "latitude": 26.8467,
  "longitude": 80.9462,
  "geoLocation": "NA"
}
```

The latitude and longitude above are illustrative only. At runtime the Login Controller obtains actual coordinates through the browser Geolocation API. The browser must grant location permission; if permission is denied or unavailable, the login request is not sent. The `geoLocation` field is the literal string `"NA"`.

## Backend-managed authentication

The selected strategy is `strategy: "backend"`. Universal Admin UI does not impose a Cookie or Bearer Token contract. The Host Application adapts the request and response to the connected backend.

For the current News Networks India cross-origin integration, `credentials: "include"` is retained as the request transport setting. This setting does not prove that the backend uses cookie authentication. If the backend requires a different mechanism, update the Host Application's `auth.config.js` and `AuthService` only after confirming its contract.

The backend must allow the exact Demo Admin origin through CORS. If credentialed cross-origin requests are required, it must also return the appropriate credentialed CORS headers and compatible cookie attributes. JSON requests may trigger an OPTIONS preflight.

## Login request flow

1. The user submits the form.
2. `LoginController` validates the HTML form and obtains browser coordinates.
3. `LoginController` calls `AuthService.login(credentials)`.
4. `AuthService` calls the Core `apiClient.post()`.
5. Core ApiClient returns the HTTP status and original parsed response body.
6. The Host Application mapper converts the backend-specific response into one of:
   - `{ type: "success", redirectUrl, accessToken, user }`
   - `{ type: "otp", message, challengeId, destination }`
   - `{ type: "error", message, httpStatus }`
7. `LoginController` reacts to this normalized Host Application result.

## Backend response mapping is an example

The current `auth.mapper.js` demonstrates one sample response shape; it is not a confirmed News Networks India response contract.

Success example:

```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "redirect_url": "/dashboard",
    "access_token": "example-token"
  }
}
```

OTP example:

```json
{
  "status": "otp_required",
  "message": "Verification code sent",
  "data": {
    "challenge_id": "example-challenge",
    "destination": "user@example.com"
  }
}
```

Replace the mapping in `auth.mapper.js` only after the actual backend response format is known. Do not move this interpretation into Framework Core.

## OTP extension point

When the mapper returns `type: "otp"`, LoginController dispatches a bubbling `admin-ui:otp-required` CustomEvent from the rendered Login Page. The Host Application can listen for this event and open its OTP UI. OTP verification and resend endpoints are not guessed or implemented until the backend contract is supplied.

## Important notes

- Password values are not trimmed.
- Browser coordinates are required by the supplied backend validation rules.
- `geoLocation` is sent as the literal string `"NA"`.
- Redirect URLs are restricted to the current origin.
- The real backend response shape and authentication/session mechanism still need confirmation.
