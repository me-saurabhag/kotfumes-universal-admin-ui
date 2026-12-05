import { RegisterPage as ExistingRegisterPage } from "./register-page.js";
import { AuthFormController } from "./auth-form-controller.js";
export class RegisterRoutePage {
  constructor(context) { this.context = context; this.root = context.root; this.config = context.services.appConfig; this.element = null; }
  render() { this.element = new ExistingRegisterPage(this.root, this.config).render(); return this.element; }
  destroy() { this.element?.remove(); this.element = null; this.root = null; this.context = null; }
}
export class RegisterRouteBehaviour {
  constructor(page) { this.page = page; this.controller = null; }
  mount() { this.controller = new AuthFormController(this.page.element, { kind: "register" }); this.controller.initialize(); }
  destroy() { this.controller?.destroy(); this.controller = null; this.page = null; }
}
