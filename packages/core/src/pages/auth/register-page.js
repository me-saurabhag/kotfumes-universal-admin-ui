import { AuthPageRenderer } from "./auth-page-renderer.js";

/** Application registration Page. It owns presentation, not registration API logic. */
export class RegisterPage {
  constructor(root, appConfig) {
    if (!root) throw new TypeError("A Registration Page root element is required.");
    this.root = root;
    this.appConfig = appConfig;
    this.element = null;
    this.previousBodyClass = document.body.className;
    this.previousTitle = document.title;
  }

  render() {
    if (this.element) return this.element;
    this.element = AuthPageRenderer.renderAuthPage(this.root, {
      kind: "register",
      pageConfig: this.appConfig.auth?.register,
      appConfig: this.appConfig,
    });
    return this.element;
  }

  destroy() {
    this.element?.remove();
    this.element = null;
    if (this.previousBodyClass !== null) document.body.className = this.previousBodyClass;
    if (this.previousTitle !== null) document.title = this.previousTitle;
    this.root = null;
    this.appConfig = null;
    this.previousBodyClass = null;
    this.previousTitle = null;
  }
}

export default RegisterPage;
