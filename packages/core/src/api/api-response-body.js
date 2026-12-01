/**
 * @deprecated Backend response bodies are no longer normalized.
 *
 * ApiClient returns the original parsed body directly as ApiResponse.response.
 * This compatibility class is retained temporarily for existing imports only.
 */
export default class ApiResponseBody {
  constructor(payload = null) {
    this.payload = payload;
  }
}
