/**
 * Host Application authentication service.
 *
 * This class owns the backend-specific login integration. Framework Core
 * remains responsible only for HTTP transport through ApiClient.
 */
import { apiClient as defaultApiClient } from "@universal-admin-ui/core";
import appConfig from "../../config/app.config.js";
import authConfig from "./auth.config.js";
import { AuthResponseMapper } from "./auth.mapper.js";

export class AuthService {
  constructor({
    client = defaultApiClient,
    applicationConfig = appConfig,
    authenticationConfig = authConfig,
    responseMapper = AuthResponseMapper.mapLoginResponse,
  } = {}) {
    this.apiClient = client;
    this.appConfig = applicationConfig;
    this.authConfig = authenticationConfig;
    this.responseMapper = responseMapper;
  }

  getRequestOptions() {
    return {
      baseURL: this.appConfig.api?.baseUrl ?? "",
      credentials: this.authConfig.credentials ?? "same-origin",
    };
  }

  /**
   * Send login credentials and convert the raw HTTP response into the
   * Host Application's normalized login result.
   */
  async login(credentials) {
    const endpoint = this.appConfig.api?.endpoints?.login ?? "/auth/login";
    const apiResponse = await this.apiClient.post(
      endpoint,
      credentials,
      this.getRequestOptions(),
    );

    return this.responseMapper(apiResponse);
  }

  /**
   * Reuse the backend's configured request mode in other Host Application
   * services when they need the same session credentials.
   */
  getAuthenticatedRequestOptions() {
    return this.getRequestOptions();
  }
}

export default AuthService;
