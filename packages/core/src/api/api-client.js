import { API_CONTENT_TYPES, API_DEFAULTS } from "./config.js";
import ApiResponse from "./api-response.js";
import ApiResponseBody from "./api-response-body.js";

function isFormData(value) {
  return typeof FormData !== "undefined" && value instanceof FormData;
}

function isBlob(value) {
  return typeof Blob !== "undefined" && value instanceof Blob;
}

function buildQuery(url, params) {
  if (!params || typeof params !== "object") return url;

  const parsed = new URL(url, globalThis.location?.origin ?? "http://localhost");
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item !== undefined && item !== null) parsed.searchParams.append(key, String(item));
      }
    } else if (typeof value === "object") {
      parsed.searchParams.set(key, JSON.stringify(value));
    } else {
      parsed.searchParams.set(key, String(value));
    }
  }

  // Preserve relative URLs for browser requests where no base URL was configured.
  if (!/^https?:\/\//i.test(url) && !url.startsWith("//")) {
    return parsed.pathname + parsed.search + parsed.hash;
  }
  return parsed.toString();
}

function makeErrorResponse(httpStatus, errorCode, message, data = null) {
  return new ApiResponse(httpStatus, new ApiResponseBody({
    error: true,
    errorCode,
    message,
    data,
  }));
}

/**
 * Reusable Fetch API client.
 *
 * The client does not own application routes, login redirects, token storage,
 * or business rules. Supply those policies from the consuming application.
 */
export class ApiClient {
  constructor(options = {}) {
    this.defaults = {
      ...API_DEFAULTS,
      ...options,
      headers: { ...API_DEFAULTS.headers, ...(options.headers ?? {}) },
      csrf: { ...API_DEFAULTS.csrf, ...(options.csrf ?? {}) },
    };
  }

  configure(options = {}) {
    this.defaults = {
      ...this.defaults,
      ...options,
      headers: { ...this.defaults.headers, ...(options.headers ?? {}) },
      csrf: { ...this.defaults.csrf, ...(options.csrf ?? {}) },
    };
    return this;
  }

  get(url, params = {}, options = {}) {
    return this.request("GET", url, params, options);
  }

  post(url, data = {}, options = {}) {
    return this.request("POST", url, data, options);
  }

  put(url, data = {}, options = {}) {
    return this.request("PUT", url, data, options);
  }

  patch(url, data = {}, options = {}) {
    return this.request("PATCH", url, data, options);
  }

  delete(url, data = {}, options = {}) {
    return this.request("DELETE", url, data, options);
  }

  upload(url, formData, options = {}) {
    if (!isFormData(formData)) {
      return Promise.resolve(makeErrorResponse(0, 0, "Upload data must be a FormData instance."));
    }
    return this.request("POST", url, formData, options);
  }

  uploadImage(url, fileType, file, options = {}) {
    if (typeof FormData === "undefined") {
      return Promise.resolve(makeErrorResponse(0, 0, "FormData is not supported in this environment."));
    }
    const formData = new FormData();
    formData.append("fileType", fileType);
    formData.append("file", file);
    return this.upload(url, formData, options);
  }

  async request(method, endpoint, data = null, options = {}) {
    const settings = {
      ...this.defaults,
      ...options,
      headers: { ...this.defaults.headers, ...(options.headers ?? {}) },
      csrf: { ...this.defaults.csrf, ...(options.csrf ?? {}) },
    };

    const baseURL = settings.baseURL ?? "";
    const requestUrl = /^https?:\/\//i.test(endpoint)
      ? endpoint
      : `${baseURL.replace(/\/$/, "")}/${String(endpoint).replace(/^\//, "")}`;
    const controller = new AbortController();
    const timeoutMs = Number(settings.timeout ?? 30000);
    let timeoutId;
    let externalAbortHandler;

    if (settings.signal) {
      if (settings.signal.aborted) controller.abort();
      else {
        externalAbortHandler = () => controller.abort();
        settings.signal.addEventListener("abort", externalAbortHandler, { once: true });
      }
    }

    const headers = new Headers(settings.headers);
    let body;

    try {
      const parsedUrl = new URL(requestUrl, globalThis.location?.origin ?? "http://localhost");
      const isSameOrigin = !globalThis.location || parsedUrl.origin === globalThis.location.origin;
      let finalUrl = requestUrl;

      if (method === "GET") {
        finalUrl = buildQuery(requestUrl, data);
      } else if (data !== null && data !== undefined) {
        if (isFormData(data) || isBlob(data)) {
          body = data;
          headers.delete("Content-Type");
        } else if (typeof data === "string") {
          body = data;
          if (!headers.has("Content-Type")) headers.set("Content-Type", "text/plain;charset=UTF-8");
        } else {
          body = JSON.stringify(data);
          if (!headers.has("Content-Type")) headers.set("Content-Type", API_CONTENT_TYPES.JSON);
        }
      }

      if (settings.csrf?.enabled && isSameOrigin && typeof document !== "undefined") {
        const token = document.querySelector(`meta[name="${settings.csrf.metaName}"]`)?.getAttribute("content");
        if (token && !headers.has(settings.csrf.headerName)) {
          headers.set(settings.csrf.headerName, token);
        }
      }

      if (typeof settings.onRequestStart === "function") settings.onRequestStart({ method, url: finalUrl });
      if (typeof settings.loader?.show === "function") settings.loader.show(settings.loaderTitle, settings.loaderMessage);
      if (settings.showLoader && typeof settings.showLoader === "function") settings.showLoader();

      timeoutId = setTimeout(() => controller.abort(), timeoutMs);
      const response = await fetch(finalUrl, {
        method,
        headers,
        body,
        credentials: settings.credentials ?? "same-origin",
        redirect: settings.redirect ?? "follow",
        cache: settings.cache,
        signal: controller.signal,
      });

      if (response.status === 401 && typeof settings.onUnauthorized === "function") {
        await settings.onUnauthorized(response);
      }

      if (response.redirected) {
        return new ApiResponse(302, new ApiResponseBody({
          error: false,
          errorCode: 302,
          message: "Redirect",
          data: { url: response.url },
        }));
      }

      let payload;
      const contentType = response.headers.get("content-type") ?? "";
      if (response.status === 204 || response.status === 205) {
        payload = { error: false, errorCode: 200, message: "Request completed.", data: null };
      } else if (contentType.includes("application/json") || contentType.includes("+json")) {
        try {
          payload = await response.json();
        } catch {
          payload = { error: true, errorCode: response.status, message: "Invalid JSON response.", data: null };
        }
      } else {
        const text = await response.text();
        payload = {
          error: !response.ok,
          errorCode: response.status,
          message: text || (response.ok ? "Request completed." : response.statusText),
          data: null,
        };
      }

      const normalized = new ApiResponseBody(payload);
      if (!response.ok && !normalized.error) normalized.error = true;
      if (!normalized.errorCode) normalized.errorCode = response.status;
      return new ApiResponse(response.status, normalized);
    } catch (error) {
      if (error?.name === "AbortError") {
        const wasCancelled = settings.signal?.aborted;
        return makeErrorResponse(0, wasCancelled ? 499 : 408, wasCancelled ? "Request cancelled." : "Request timeout.");
      }
      return makeErrorResponse(0, 0, "Unable to connect to server.");
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
      if (settings.signal && externalAbortHandler) {
        settings.signal.removeEventListener("abort", externalAbortHandler);
      }
      if (typeof settings.loader?.dismiss === "function") settings.loader.dismiss();
      if (typeof settings.onRequestEnd === "function") settings.onRequestEnd();
    }
  }
}

export const apiClient = new ApiClient();

export function configureApiClient(options = {}) {
  apiClient.configure(options);
  return apiClient;
}

export default apiClient;
