import { renderAuthPage } from "./auth-page-renderer.js";

/** Application-level Registration Page. It owns presentation, not registration API logic. */
export class RegisterPage {
  constructor(root, appConfig) {
    if (!root) throw new TypeError("A Registration Page root element is required.");
    this.root = root;
    this.appConfig = appConfig;
    this.element = null;
  }

  render() {
    this.element = renderAuthPage(this.root, {
      kind: "register",
      pageConfig: this.appConfig.auth?.register,
      appConfig: this.appConfig,
    });
    return this.element;
  }
}

export default RegisterPage;
