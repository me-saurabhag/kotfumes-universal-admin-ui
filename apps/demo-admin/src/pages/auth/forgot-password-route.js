import { ForgotPasswordPage as ExistingForgotPasswordPage } from "./forgot-password-page.js";
import { AuthFormController } from "./auth-form-controller.js";
export class ForgotPasswordRoutePage {
  constructor(context) { this.context = context; this.root = context.root; this.config = context.services.appConfig; this.element = null; }
  render() { this.element = new ExistingForgotPasswordPage(this.root, this.config).render(); return this.element; }
  destroy() { this.element?.remove(); this.element = null; this.root = null; this.context = null; }
}
export class ForgotPasswordRouteBehaviour {
  constructor(page) { this.page = page; this.controller = null; }
  mount() { this.controller = new AuthFormController(this.page.element, { kind: "forgot-password" }); this.controller.initialize(); }
  destroy() { this.controller?.destroy(); this.controller = null; this.page = null; }
}
