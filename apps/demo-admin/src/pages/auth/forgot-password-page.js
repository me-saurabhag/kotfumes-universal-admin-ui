import { AuthPageRenderer } from "./auth-page-renderer.js";

/** Application password-reset Page. It owns presentation, not reset API logic. */
export class ForgotPasswordPage {
  constructor(root, appConfig) {
    if (!root) throw new TypeError("A Forgot Password Page root element is required.");
    this.root = root;
    this.appConfig = appConfig;
    this.element = null;
  }

  render() {
    if (this.element) return this.element;
    this.element = AuthPageRenderer.AuthPageRenderer.renderAuthPage(this.root, {
      kind: "forgot-password",
      pageConfig: this.appConfig.auth?.forgotPassword,
      appConfig: this.appConfig,
    });
    return this.element;
  }

  destroy() {
    this.element?.remove();
    this.element = null;
    this.root = null;
    this.appConfig = null;
  }
}

export default ForgotPasswordPage;
