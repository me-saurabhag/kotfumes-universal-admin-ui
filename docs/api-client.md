# API Client

The Core API Client handles HTTP transport. It does not enforce a backend response schema.

## Response wrapper

Every received HTTP response is returned in the same shape:

```js
{
  httpStatus: 200,
  response: {
    // Original backend response body
  }
}
```

- `httpStatus` is the HTTP status code.
- `response` is the parsed JSON value, response text, or `null` for an empty body.
- The body is not rewritten or interpreted. Backend-specific fields such as `success`, `error`, `message`, `data`, and `errors` remain the backend's responsibility.

This applies equally to HTTP 2xx, 3xx, 401, 403, 422, 5xx, and other received HTTP statuses. Callers decide what each status and body means.

## Status helpers

```js
const result = await apiClient.post("/auth/login", credentials);

if (result.isSuccess) {
  // HTTP status is in the 2xx range.
}

if (result.isUnauthorized) {
  // HTTP status is 401.
}

if (result.hasError) {
  // HTTP status is 4xx/5xx, or zero.
}
```

These helpers inspect only `httpStatus`. They never inspect backend response fields.

## Network errors, timeout, and cancellation

If no HTTP response is received, the client throws `ApiClientError`. It is not an HTTP response and therefore has `httpStatus: 0` and `response: null`.

```js
import { apiClient, ApiClientError } from "@universal-admin-ui/core";

try {
  const result = await apiClient.get("/health");
} catch (error) {
  if (error instanceof ApiClientError) {
    // error.code: NETWORK_ERROR, REQUEST_TIMEOUT, or REQUEST_CANCELLED
  }
}
```

## Body parsing

- JSON content types are parsed into JavaScript values.
- Non-JSON response bodies remain strings.
- Empty 204/205 responses return `response: null`.
- Malformed JSON is returned as its original text rather than replaced with a fabricated error object.

## Authentication and security

Configure `credentials: "include"` when the host application's cookie/session setup requires cross-origin credentials. Same-origin credentials remain the default. The Core does not persist authentication tokens in localStorage. A consuming application may provide `onUnauthorized` for its own unauthorized-session policy.

## Example: different backend contracts

```js
const result = await apiClient.get("/users");

// Backend A
if (result.httpStatus === 200 && result.response.success) {
  renderUsers(result.response.data);
}

// Backend B
if (result.httpStatus === 200 && result.response.status === "ok") {
  renderUsers(result.response.payload);
}

// Validation contract
if (result.httpStatus === 422) {
  showErrors(result.response.errors);
}
```

The Core transport layer stays unchanged for all three backends.
