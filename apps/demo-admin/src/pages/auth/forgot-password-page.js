import { renderAuthPage } from "./auth-page-renderer.js";

/** Application-level password reset Page. It owns presentation, not reset API logic. */
export class ForgotPasswordPage {
  constructor(root, appConfig) {
    if (!root) throw new TypeError("A Forgot Password Page root element is required.");
    this.root = root;
    this.appConfig = appConfig;
    this.element = null;
  }

  render() {
    this.element = renderAuthPage(this.root, {
      kind: "forgot-password",
      pageConfig: this.appConfig.auth?.forgotPassword,
      appConfig: this.appConfig,
    });
    return this.element;
  }
}

export default ForgotPasswordPage;
