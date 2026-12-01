/**
 * Default settings for the backend-independent Core API client.
 * Applications can override these values through configureApiClient().
 */
export const API_DEFAULTS = Object.freeze({
  baseURL: "",
  timeout: 30000,
  credentials: "same-origin",
  headers: Object.freeze({
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  }),
  csrf: Object.freeze({
    enabled: true,
    metaName: "csrf-token",
    headerName: "X-CSRF-TOKEN",
  }),
});

export const API_CONTENT_TYPES = Object.freeze({
  JSON: "application/json",
});
