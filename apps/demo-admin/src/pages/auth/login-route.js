import { LoginPage as ExistingLoginPage } from "./login.js";
import { LoginController } from "./login-controller.js";
import { AuthService } from "../../services/auth/auth.service.js";

export class LoginRoutePage {
  constructor(context) {
    this.context = context;
    this.root = context.root;
    this.config = context.services.appConfig;
    this.element = null;
  }
  render() {
    this.element = new ExistingLoginPage(this.root, this.config).render();
    return this.element;
  }
  getElement(id) {
    return this.element?.querySelector(`#${CSS.escape(id)}`) ?? null;
  }
  destroy() {
    this.element?.remove();
    this.element = null;
    this.root = null;
    this.context = null;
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
