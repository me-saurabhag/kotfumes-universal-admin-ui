# Core API Client

The Core API Client is a backend-independent Fetch transport. It returns the original parsed response body and does not impose an application response schema.

## Public imports

```javascript
import {
  apiClient,
  ApiClient,
  ApiClientError,
  ApiResponse,
} from "@universal-admin-ui/core";
```

## Configuration

Configure the shared instance through its class instance method, or create an isolated client:

```javascript
apiClient.configure({
  baseURL: "/api",
  timeout: 30000,
  credentials: "same-origin",
});

const isolatedClient = new ApiClient({
  baseURL: "https://api.example.com",
  timeout: 15000,
});
```

There is no standalone configuration helper. Application-specific settings belong in the consuming application's configuration and startup layer.

## Request methods

```javascript
const response = await apiClient.get("/users", { page: 1 });
const created = await apiClient.post("/users", { name: "Asha" });
const updated = await apiClient.put("/users/7", { name: "Asha" });
const patched = await apiClient.patch("/users/7", { active: true });
const removed = await apiClient.delete("/users/7");
```

Available methods: `get`, `post`, `put`, `patch`, `delete`, `upload`, and `uploadImage`.

Request options may override `timeout`, `headers`, `credentials`, `redirect`, `cache`, `signal`, `csrf`, `loader`, `onRequestStart`, `onRequestEnd`, and `onUnauthorized`.

`FormData` and `Blob` bodies are sent without manually setting a multipart Content-Type header. GET arrays become repeated query parameters; object values are JSON-encoded.

## Response contract

Every received HTTP response is returned in the same wrapper:

```javascript
{
  httpStatus: 200,
  response: {
    // Original backend response body, unchanged
  }
}
```

- `httpStatus` is the HTTP status code.
- `response` is parsed JSON, response text, or `null` for an empty 204/205 body.
- `isSuccess`, `isUnauthorized`, `hasError` and `hasRedirect` derive from HTTP status only.
- Backend-specific fields such as `status`, `success`, `errorCode`, `message`, `data` and `errors` are not interpreted by Core.

If no HTTP response is received, the client throws `ApiClientError` with a code such as `NETWORK_ERROR`, `REQUEST_TIMEOUT` or `REQUEST_CANCELLED`.

## Application boundary

Put endpoint-specific methods and response mapping in the consumer application's `src/services/` directory. Core owns generic HTTP mechanics only. Do not put Page-specific endpoints, backend response mapping or authentication policy into Core.
