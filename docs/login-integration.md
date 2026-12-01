# Demo Admin Login Integration

## Responsibility boundary

The Login UI never calls an external API and never imports the Core API Client.

- `pages/auth/login.js` renders the login form and its visual states.
- `pages/auth/login-controller.js` handles form submission, browser geolocation, loading, feedback, and navigation.
- `services/auth/auth.service.js` owns authentication HTTP calls.
- `services/auth/auth.mapper.js` interprets this Host Application's backend response body.
- `services/auth/auth.config.js` selects the cookie or token strategy.
- `packages/core/src/api/api-client.js` only performs HTTP transport and returns `{ httpStatus, response }`.

## News Networks India login request

The Demo Admin Host Application is currently configured to send a JSON POST request to:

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

The latitude and longitude above are illustrative only. At runtime the Login Controller obtains the actual coordinates through the browser Geolocation API. The browser must grant location permission; if permission is denied or unavailable, the login request is not sent. The `geoLocation` field is the literal string `"NA"` as requested.

The API is cross-origin from the local Vite Demo Admin. Cookie credentials are therefore configured as `include`. The backend must allow the exact Demo Admin origin through credentialed CORS and set compatible cookies. If the backend uses a different authentication mechanism, update the Host Application auth configuration accordingly.

## Login request flow

1. The user submits the form.
2. The Login Controller validates the HTML form and obtains browser coordinates.
3. The Login Controller calls the Host Application's `login(credentials)` service.
4. The Auth Service calls the Framework's `apiClient.post()`.
5. The Core API Client returns the HTTP status and original parsed response body.
6. The Host Application mapper converts that backend-specific response into one of:
   - `{ type: "success", redirectUrl, accessToken, user }`
   - `{ type: "otp", message, challengeId, destination }`
   - `{ type: "error", message, httpStatus }`
7. The Login Controller reacts to this Host Application result. It does not inspect backend fields.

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

- `strategy: "cookie"`: uses the configured Fetch credentials mode. For a cross-origin API, `credentials: "include"` requires the backend's CORS response to allow the exact requesting origin and credentials. CSRF requirements must be configured for the host/backend.
- `strategy: "token"`: the example keeps the access token in memory and adds a Bearer header through `getAuthenticatedRequestOptions()`. The Host Application remains responsible for token refresh and any persistence policy.

## OTP extension point

When the mapper returns `type: "otp"`, the Login Controller dispatches a bubbling `admin-ui:otp-required` CustomEvent from the rendered login page. The Host Application can listen for this event and open its OTP UI. The OTP verification/resend endpoint and dialog markup must be connected to the actual backend contract; they are intentionally not guessed in this sample.

## Important notes

- Password values are not trimmed.
- Browser coordinates are required by the supplied backend validation rules.
- `geoLocation` is sent as the literal string `"NA"`.
- The redirect URL is restricted to the current origin to prevent an untrusted backend body from causing an arbitrary external redirect.
- The demo mapper's response fields are not a Framework contract. The actual backend response format has not yet been supplied, so successful-login interpretation may still need adjustment.
