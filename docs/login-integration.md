# Demo Admin Login Integration

## Responsibility boundary

The Login UI never calls an external API and never imports the Core API Client.

- `pages/auth/login.js` renders the login form and its visual states.
- `pages/auth/login-controller.js` handles form submission, loading, feedback, and navigation.
- `services/auth/auth.service.js` owns authentication HTTP calls.
- `services/auth/auth.mapper.js` interprets this Host Application's backend response body.
- `services/auth/auth.config.js` selects the cookie or token strategy.
- `packages/core/src/api/api-client.js` only performs HTTP transport and returns `{ httpStatus, response }`.

## Login request flow

1. The user submits the form.
2. The Login Controller validates the HTML form and calls the Host Application's `login(credentials)` service.
3. The Auth Service calls the Framework's `apiClient.post()`.
4. The Core API Client returns the HTTP status and original parsed response body.
5. The Host Application mapper converts that backend-specific response into one of:
   - `{ type: "success", redirectUrl, accessToken, user }`
   - `{ type: "otp", message, challengeId, destination }`
   - `{ type: "error", message, httpStatus }`
6. The Login Controller reacts to this Host Application result. It does not inspect backend fields.

## Backend response mapping is an example

The current `auth.mapper.js` intentionally demonstrates one sample response shape:

Success:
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

OTP:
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

These are illustrative only, not a Universal Admin UI API standard. Replace the mapping in `auth.mapper.js` to match the connected backend. Do not move this interpretation into Framework Core.

## Select an authentication strategy

Edit `services/auth/auth.config.js`:

- `strategy: "cookie"`: uses the configured Fetch credentials mode. For a cross-origin API, configure `credentials: "include"` and ensure the backend's CORS and cookie settings permit credentialed requests. CSRF requirements must be configured for the host/backend.
- `strategy: "token"`: the example keeps the access token in memory and adds a Bearer header through `getAuthenticatedRequestOptions()`. The Host Application remains responsible for token refresh and any persistence policy.

The default is cookie with `same-origin`. The API base URL and login endpoint are configured in `config/app.config.js`.

## OTP extension point

When the mapper returns `type: "otp"`, the Login Controller dispatches a bubbling `admin-ui:otp-required` CustomEvent from the rendered login page. The Host Application can listen for this event and open its OTP UI. The OTP verification/resend endpoint and dialog markup must be connected to the actual backend contract; they are intentionally not guessed in this sample.

## Important notes

- Password values are not trimmed.
- The redirect URL is restricted to the current origin to prevent an untrusted backend body from causing an arbitrary external redirect.
- The demo mapper's response fields are not a Framework contract.
- This example does not claim to be connected to a real authentication backend until the endpoint, base URL, response mapper, and cookie/CORS or token configuration are supplied for that backend.
