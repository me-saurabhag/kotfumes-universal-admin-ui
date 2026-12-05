import { API_CONTENT_TYPES, API_DEFAULTS } from "./config.js";
import ApiResponse from "./api-response.js";

/**
 * Error raised when an HTTP response could not be received.
 * HTTP error statuses (401, 422, 500, etc.) do not throw this error:
 * they are returned as ordinary ApiResponse instances.
 */
export class ApiClientError extends Error {
  constructor(message, { code = "NETWORK_ERROR", cause = null } = {}) {
    super(message);
    this.name = "ApiClientError";
    this.code = code;
    this.httpStatus = 0;
    this.response = null;
    if (cause) this.cause = cause;
  }
}

/**
 * Reusable Fetch API client.
 *
 * The client handles HTTP transport and parsing only. It does not interpret
 * backend response fields or own application routes, authentication policy,
 * token storage, or business rules.
 */
export class ApiClient {
  static isFormData(value) {
    return typeof FormData !== "undefined" && value instanceof FormData;
  }

  static isBlob(value) {
    return typeof Blob !== "undefined" && value instanceof Blob;
  }

  static buildQuery(url, params) {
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

    if (!/^https?:\/\//i.test(url) && !url.startsWith("//")) {
      return parsed.pathname + parsed.search + parsed.hash;
    }
    return parsed.toString();
  }

  static ApiClient.isFormData(value) {
    return typeof FormData !== "undefined" && value instanceof FormData;
  }

  static ApiClient.isBlob(value) {
    return typeof Blob !== "undefined" && value instanceof Blob;
  }

  static ApiClient.buildQuery(url, params) {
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

    if (!/^https?:\/\//i.test(url) && !url.startsWith("//")) {
      return parsed.pathname + parsed.search + parsed.hash;
    }
    return parsed.toString();
  }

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
    if (!ApiClient.ApiClient.isFormData(formData)) {
      return Promise.reject(new TypeError("Upload data must be a FormData instance."));
    }
    return this.request("POST", url, formData, options);
  }

  uploadImage(url, fileType, file, options = {}) {
    if (typeof FormData === "undefined") {
      return Promise.reject(new TypeError("FormData is not supported in this environment."));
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
        finalUrl = ApiClient.ApiClient.buildQuery(requestUrl, data);
      } else if (data !== null && data !== undefined) {
        if (ApiClient.ApiClient.isFormData(data) || ApiClient.ApiClient.isBlob(data)) {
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
      const httpResponse = await fetch(finalUrl, {
        method,
        headers,
        body,
        credentials: settings.credentials ?? "same-origin",
        redirect: settings.redirect ?? "follow",
        cache: settings.cache,
        signal: controller.signal,
      });

      const response = await this.parseResponse(httpResponse);

      if (httpResponse.status === 401 && typeof settings.onUnauthorized === "function") {
        await settings.onUnauthorized(httpResponse);
      }

      return new ApiResponse(httpResponse.status, response);
    } catch (error) {
      if (error instanceof ApiClientError) throw error;

      if (error?.name === "AbortError") {
        const wasCancelled = settings.signal?.aborted;
        throw new ApiClientError(
          wasCancelled ? "Request cancelled." : "Request timeout.",
          { code: wasCancelled ? "REQUEST_CANCELLED" : "REQUEST_TIMEOUT", cause: error },
        );
      }

      throw new ApiClientError("Unable to connect to server.", {
        code: "NETWORK_ERROR",
        cause: error,
      });
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
      if (settings.signal && externalAbortHandler) {
        settings.signal.removeEventListener("abort", externalAbortHandler);
      }
      if (typeof settings.loader?.dismiss === "function") settings.loader.dismiss();
      if (typeof settings.onRequestEnd === "function") settings.onRequestEnd();
    }
  }

  /**
   * Parse the transport body without imposing a backend-specific schema.
   * JSON bodies become JavaScript values; non-JSON bodies remain text.
   */
  async parseResponse(httpResponse) {
    if (httpResponse.status === 204 || httpResponse.status === 205) return null;

    const rawText = await httpResponse.text();
    if (!rawText) return null;

    const contentType = httpResponse.headers.get("content-type") ?? "";
    if (contentType.includes("application/json") || contentType.includes("+json")) {
      try {
        return JSON.parse(rawText);
      } catch {
        // Keep malformed JSON available to the caller instead of replacing it.
        return rawText;
      }
    }

    return rawText;
  }
}

export const apiClient = new ApiClient();


export default apiClient;/**
 * Error raised when an HTTP response could not be received.
 * HTTP error statuses (401, 422, 500, etc.) do not throw this error:
 * they are returned as ordinary ApiResponse instances.
 */
export class ApiClientError extends Error {
  constructor(message, { code = "NETWORK_ERROR", cause = null } = {}) {
    super(message);
    this.name = "ApiClientError";
    this.code = code;
    this.httpStatus = 0;
    this.response = null;
    if (cause) this.cause = cause;
  }
}

/**
 * Reusable Fetch API client.
 *
 * The client handles HTTP transport and parsing only. It does not interpret
 * backend response fields or own application routes, authentication policy,
 * token storage, or business rules.
 */
export class ApiClient {
  static ApiClient.isFormData(value) {
    return typeof FormData !== "undefined" && value instanceof FormData;
  }

  static ApiClient.isBlob(value) {
    return typeof Blob !== "undefined" && value instanceof Blob;
  }

  static ApiClient.buildQuery(url, params) {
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

    if (!/^https?:\/\//i.test(url) && !url.startsWith("//")) {
      return parsed.pathname + parsed.search + parsed.hash;
    }
    return parsed.toString();
  }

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
    if (!ApiClient.ApiClient.isFormData(formData)) {
      return Promise.reject(new TypeError("Upload data must be a FormData instance."));
    }
    return this.request("POST", url, formData, options);
  }

  uploadImage(url, fileType, file, options = {}) {
    if (typeof FormData === "undefined") {
      return Promise.reject(new TypeError("FormData is not supported in this environment."));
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
        finalUrl = ApiClient.ApiClient.buildQuery(requestUrl, data);
      } else if (data !== null && data !== undefined) {
        if (ApiClient.ApiClient.isFormData(data) || ApiClient.ApiClient.isBlob(data)) {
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
      const httpResponse = await fetch(finalUrl, {
        method,
        headers,
        body,
        credentials: settings.credentials ?? "same-origin",
        redirect: settings.redirect ?? "follow",
        cache: settings.cache,
        signal: controller.signal,
      });

      const response = await this.parseResponse(httpResponse);

      if (httpResponse.status === 401 && typeof settings.onUnauthorized === "function") {
        await settings.onUnauthorized(httpResponse);
      }

      return new ApiResponse(httpResponse.status, response);
    } catch (error) {
      if (error instanceof ApiClientError) throw error;

      if (error?.name === "AbortError") {
        const wasCancelled = settings.signal?.aborted;
        throw new ApiClientError(
          wasCancelled ? "Request cancelled." : "Request timeout.",
          { code: wasCancelled ? "REQUEST_CANCELLED" : "REQUEST_TIMEOUT", cause: error },
        );
      }

      throw new ApiClientError("Unable to connect to server.", {
        code: "NETWORK_ERROR",
        cause: error,
      });
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
      if (settings.signal && externalAbortHandler) {
        settings.signal.removeEventListener("abort", externalAbortHandler);
      }
      if (typeof settings.loader?.dismiss === "function") settings.loader.dismiss();
      if (typeof settings.onRequestEnd === "function") settings.onRequestEnd();
    }
  }

  /**
   * Parse the transport body without imposing a backend-specific schema.
   * JSON bodies become JavaScript values; non-JSON bodies remain text.
   */
  async parseResponse(httpResponse) {
    if (httpResponse.status === 204 || httpResponse.status === 205) return null;

    const rawText = await httpResponse.text();
    if (!rawText) return null;

    const contentType = httpResponse.headers.get("content-type") ?? "";
    if (contentType.includes("application/json") || contentType.includes("+json")) {
      try {
        return JSON.parse(rawText);
      } catch {
        // Keep malformed JSON available to the caller instead of replacing it.
        return rawText;
      }
    }

    return rawText;
  }
}

export const apiClient = new ApiClient();


export default apiClient;
