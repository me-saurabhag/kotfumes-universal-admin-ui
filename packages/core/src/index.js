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

export { default as ViewBinding } from "./utilities/view-binding.js";
export { default as Validation } from "./utilities/validation.js";
export { default as LocationManager } from "./utilities/location-manager.js";
export { default as Toast } from "./components/toast.js";
export { default as Loader } from "./components/loader.js";
export { default as FieldError } from "./components/field-error.js";
export { default as BasePage } from "./pages/base-page.js";
export { default as LocationAwarePage } from "./pages/location-aware-page.js";

export { default as PinInput } from "./components/pin-input.js";

export { default as DatePicker } from "./components/date-picker.js";

export { default as StatusDialog } from "./components/status-dialog.js";

export { default as OtpManager } from "./components/otp-manager.js";
