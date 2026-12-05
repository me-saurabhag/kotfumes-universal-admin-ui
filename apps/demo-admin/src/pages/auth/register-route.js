import { RegisterPage as ExistingRegisterPage } from "@universal-admin-ui/core";
import { AuthFormController } from "./auth-form-controller.js";
export class RegisterRoutePage {
  constructor(context) { this.context = context; this.config = context.services.appConfig; this.element = null; this.view = null; }
  render() {
    if (this.element) return this.element;
    const detachedRoot = document.createElement("div");
    this.view = new ExistingRegisterPage(detachedRoot, this.config);
    this.element = this.view.render();
    return this.element;
  }
  getElement(id) {
    if (!this.element || typeof id !== "string" || !id) return null;
    return Array.from(this.element.querySelectorAll("[id]")).find((element) => element.id === id) ?? null;
  }

  destroy() { this.view?.destroy(); this.view = null; this.element = null; this.context = null; this.config = null; }
}
export class RegisterRouteBehaviour {
  constructor(page) { this.page = page; this.controller = null; }
  mount() { this.controller = new AuthFormController(this.page.element, { kind: "register" }); this.controller.initialize(); }
  destroy() { this.controller?.destroy(); this.controller = null; this.page = null; }
}
