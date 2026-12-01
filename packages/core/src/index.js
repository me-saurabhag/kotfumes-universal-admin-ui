/**
 * Universal Admin UI Core
 *
 * Public exports will be added module by module after the Core API is finalized.
 * Keep application-specific pages and business logic out of this package.
 */

export {
  ApiClient,
  apiClient,
  configureApiClient,
  ApiResponse,
  ApiResponseBody,
  API_DEFAULTS,
  API_CONTENT_TYPES,
} from "./api/index.js";
