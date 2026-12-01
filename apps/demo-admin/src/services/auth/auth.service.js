/**
 * Host Application authentication service.
 *
 * All external authentication API calls live here.
 * UI files must call these functions instead of importing apiClient.
 */
import { apiClient } from "@universal-admin-ui/core";
import appConfig from "../../config/app.config.js";
import authConfig from "./auth.config.js";
import { mapLoginResponse } from "./auth.mapper.js";

// Access tokens are kept in memory only in this example.
// A page refresh clears this value; persistent refresh-token handling is
// an application/backend decision and will be designed separately.
let accessToken = null;

function requestOptions({ authenticated = false } = {}) {
  if (authConfig.strategy === "cookie") {
    return {
      baseURL: appConfig.api?.baseUrl ?? "",
      credentials: authConfig.cookie?.credentials ?? "same-origin",
    };
  }

  if (authConfig.strategy === "token") {
    const headers = {};

    if (authenticated && accessToken) {
      headers[authConfig.token?.headerName ?? "Authorization"] =
        `${authConfig.token?.prefix ?? "Bearer"} ${accessToken}`;
    }

    return {
      baseURL: appConfig.api?.baseUrl ?? "",
      credentials: "omit",
      headers,
    };
  }

  throw new Error(`Unsupported authentication strategy: ${authConfig.strategy}`);
}

/**
 * Login API call. Only this Host Application service knows the endpoint
 * and delegates backend-body interpretation to auth.mapper.js.
 */
export async function login(credentials) {
  const endpoint = appConfig.api?.endpoints?.login ?? "/auth/login";
  const apiResponse = await apiClient.post(endpoint, credentials, requestOptions());

  const result = mapLoginResponse(apiResponse);

  if (authConfig.strategy === "token" && result.type === "success") {
    accessToken = result.accessToken ?? null;
  }

  return result;
}

/**
 * Request options for other authenticated Host Application API services.
 * Example: apiClient.get("/api/profile", {}, getAuthenticatedRequestOptions())
 */
export function getAuthenticatedRequestOptions() {
  return requestOptions({ authenticated: true });
}

/** Clear the in-memory token when the Host Application logs out. */
export function clearAccessToken() {
  accessToken = null;
}
