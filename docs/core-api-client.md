# Core API Client and Response Format

The Core API module is a backend-independent Fetch wrapper. Application pages should not call `fetch()` directly. Put endpoint-specific functions in the consuming app's `src/services/` directory and use the shared Core client.

## Public imports

```js
import {
  apiClient,
  configureApiClient,
  ApiClient,
  ApiResponse,
  ApiResponseBody,
} from "@universal-admin-ui/core";
```

## Configure once at application startup

```js
configureApiClient({
  baseURL: "https://api.example.com/api",
  timeout: 30000,
  credentials: "include",
});
```

The base URL can also be left empty for same-origin API routes. Defaults are configured in Core; application-specific values belong in the app configuration/startup layer.

## Request methods

```js
const response = await apiClient.get("/users", { page: 1 });
const created = await apiClient.post("/users", { name: "Asha" });
const updated = await apiClient.put("/users/7", { name: "Asha" });
const patched = await apiClient.patch("/users/7", { active: true });
const removed = await apiClient.delete("/users/7");
```

Available methods: `get`, `post`, `put`, `patch`, `delete`, `upload`, and `uploadImage`.

Request options may override `timeout`, `headers`, `credentials`, `redirect`, `cache`, `signal`, `csrf`, `loader`, `onRequestStart`, `onRequestEnd`, and `onUnauthorized`.

`FormData` and `Blob` bodies are sent without manually setting a multipart Content-Type header. GET arrays become repeated query parameters; object values are JSON-encoded.

## Standard API response envelope

All backends should return this shared shape:

```json
{
  "error": false,
  "errorCode": 200,
  "message": "Request completed",
  "data": {}
}
```

- `error: false` means the application operation did not fail.
- `errorCode: 200` means success.
- `errorCode: 201` is reserved for an OTP / next-step response.
- Other application codes indicate application-specific outcomes/errors.
- HTTP status remains authoritative too: success and OTP require a 2xx HTTP status.

The response object exposes:

| Property | Meaning |
| --- | --- |
| `httpStatus` | Actual HTTP status |
| `response` | Normalized `ApiResponseBody` |
| `isSuccess` | HTTP 2xx + `errorCode === 200` + no error |
| `isOtp` | HTTP 2xx + `errorCode === 201` + no error |
| `isUnauthorized` | HTTP 401 |
| `hasError` | Application error, HTTP error, or network failure |
| `hasRedirect` | Followed HTTP redirect |
| `message` | Normalized message |
| `data` | Normalized data |

Example:

```js
if (response.isSuccess) {
  console.log(response.data);
} else if (response.isOtp) {
  // Continue to the OTP verification flow.
} else {
  console.error(response.message);
}
```

## Recommended page/service convention

Keep page modules focused on UI and events. Keep endpoint paths and request mapping in app services. Keep generic HTTP mechanics in Core.

```text
apps/demo-admin/src/
  pages/
    auth/
      login.js              # UI, form events, loading and error display
  services/
    auth.service.js         # login(), logout(), getCurrentUser()
  config/
    app.config.js           # app-specific API base URL and endpoint paths

packages/core/src/api/
  api-client.js             # Fetch requests
  api-response.js           # HTTP + normalized response helpers
  api-response-body.js      # Standard response envelope
  config.js                 # Generic client defaults
  index.js                  # Public API exports
```

Do not put page-specific endpoint logic in Core. Do not store sensitive access tokens in localStorage. For browser sessions, prefer Secure, HttpOnly cookies with the appropriate SameSite and CSRF protections. Configure `credentials: "include"` only when the backend's cookie/CORS policy requires it.
