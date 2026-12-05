import { LoginPage as ExistingLoginPage } from "@universal-admin-ui/core";
import { LoginController } from "./login-controller.js";
import { AuthService } from "../../services/auth/auth.service.js";

/** Transitional class adapter: preserves the approved Login markup while routing owns attachment. */
export class LoginRoutePage {
  constructor(context) {
    this.context = context;
    this.config = context.services.appConfig;
    this.element = null;
    this.view = null;
  }
  render() {
    if (this.element) return this.element;
    const detachedRoot = document.createElement("div");
    this.view = new ExistingLoginPage(detachedRoot, this.config);
    this.element = this.view.render();
    return this.element;
  }
  getElement(id) {
    return this.element?.querySelector(`#${CSS.escape(id)}`) ?? null;
  }
  destroy() {
    this.view?.destroy();
    this.view = null;
    this.element = null;
    this.context = null;
    this.config = null;
  }
}
export class LoginRouteBehaviour {
  constructor(page, context) {
    this.page = page;
    this.context = context;
    this.controller = null;
  }
  mount() {
    this.controller = new LoginController(this.page.element, {
      authService: this.context.services.authService ?? new AuthService(),
      ...this.context.services.appConfig.auth.login,
    });
    this.controller.initialize();
  }
  destroy() {
    this.controller?.destroy();
    this.controller = null;
    this.page = null;
    this.context = null;
  }
}
