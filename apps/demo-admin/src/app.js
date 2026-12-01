/**
 * Demo Admin application entry point.
 * The demo consumes the framework's Bootstrap 5.3 foundation and keeps
 * application configuration and pages outside the Core package.
 */
import "bootstrap/dist/css/bootstrap.min.css";
import "@universal-admin-ui/core/styles/core.css";
import "@universal-admin-ui/core/styles/pin-input.css";
import "@universal-admin-ui/core/styles/date-picker.css";
import "@universal-admin-ui/core/styles/status-dialog.css";
import "@universal-admin-ui/core/styles/otp-dialog.css";
import "./styles/app.css";
import "./styles/auth/login.css";
import "./styles/components-playground.css";

import appConfig from "./config/app.config.js";
import { LoginPage } from "./pages/auth/login.js";
import { LoginController } from "./pages/auth/login-controller.js";
import { AuthService } from "./services/auth/auth.service.js";
import { renderComponentsPlayground } from "./pages/components-playground.js";

const root = document.querySelector("#app");

if (appConfig.app?.favicon) {
  let favicon = document.querySelector('link[rel="icon"]');
  if (!favicon) {
    favicon = document.createElement("link");
    favicon.rel = "icon";
    document.head.append(favicon);
  }
  favicon.href = appConfig.app.favicon;
}

if (!root) {
  throw new Error('Demo Admin root element "#app" was not found.');
}

const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

if (currentPath === "/components" || currentPath === "/components-playground") {
  renderComponentsPlayground(root);
} else if (appConfig.auth.login.enabled) {
  const loginPage = new LoginPage(root, appConfig).render();
  const authService = new AuthService();
  new LoginController(loginPage, {
    authService,
    ...appConfig.auth.login,
  }).initialize();
} else {
  root.textContent = "Authentication pages are disabled in app.config.js.";
}
