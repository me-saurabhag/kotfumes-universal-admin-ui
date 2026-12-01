/**
 * Transport-level API response.
 *
 * `response` is the backend body as received (parsed JSON, text, or null).
 * No backend-specific fields are inspected or normalized here.
 */
export default class ApiResponse {
  constructor(httpStatus = 0, response = null) {
    this.httpStatus = Number(httpStatus) || 0;
    this.response = response;
  }

  /** True when the HTTP status is in the 2xx range. */
  get isSuccess() {
    return this.httpStatus >= 200 && this.httpStatus < 300;
  }

  get isUnauthorized() {
    return this.httpStatus === 401;
  }

  get hasError() {
    return this.httpStatus === 0 || this.httpStatus >= 400;
  }

  get hasRedirect() {
    return this.httpStatus >= 300 && this.httpStatus < 400;
  }
}
