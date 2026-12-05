/**
 * Demo Admin consumes Core through the AdminUI public facade.
 * All app pages are registered with the class-based Core Router.
 */
import "bootstrap/dist/css/bootstrap.min.css";
import "@universal-admin-ui/core/styles/core.css";
import "@universal-admin-ui/core/styles/pin-input.css";
import "@universal-admin-ui/core/styles/date-picker.css";
import "@universal-admin-ui/core/styles/status-dialog.css";
import "@universal-admin-ui/core/styles/otp-dialog.css";
import "./styles/app.css";
import "./styles/auth/login.css";
import "./styles/auth/auth-pages.css";
import "./styles/components-playground.css";

import { AdminUI } from "@universal-admin-ui/core";
import appConfig from "./config/app.config.js";
import { AuthService } from "./services/auth/auth.service.js";
import { LoginRoutePage, LoginRouteBehaviour } from "./pages/auth/login-route.js";
import { RegisterRoutePage, RegisterRouteBehaviour } from "./pages/auth/register-route.js";
import { ForgotPasswordRoutePage, ForgotPasswordRouteBehaviour } from "./pages/auth/forgot-password-route.js";
import { ComponentsPlaygroundPage } from "./pages/components-playground-route.js";
import { DashboardPage } from "./pages/dashboard/dashboard-page.js";
import { DashboardBehaviour } from "./pages/dashboard/dashboard-behaviour.js";

const root = document.querySelector("#app");
if (!root) throw new Error('Demo Admin root element "#app" was not found.');

if (appConfig.app?.favicon) {
  let favicon = document.querySelector('link[rel="icon"]');
  if (!favicon) {
    favicon = document.createElement("link");
    favicon.rel = "icon";
    document.head.append(favicon);
  }
  favicon.href = appConfig.app.favicon;
}

const admin = new AdminUI({
  root,
  services: { appConfig, authService: new AuthService() },
  onError: (error) => {
    console.error("[Demo Admin]", error);
    const message = document.createElement("div");
    message.className = "alert alert-danger m-4";
    message.setAttribute("role", "alert");
    message.textContent = "The requested page could not be loaded.";
    root.replaceChildren(message);
  },
});

admin.router
  .register({ path: "/", page: LoginRoutePage, behaviour: LoginRouteBehaviour })
  .register({ path: "/login", page: LoginRoutePage, behaviour: LoginRouteBehaviour });

if (appConfig.auth.register?.enabled) {
  admin.router.register({
    path: "/register",
    page: RegisterRoutePage,
    behaviour: RegisterRouteBehaviour,
  });
}

if (appConfig.auth.forgotPassword?.enabled) {
  admin.router.register({
    path: "/forgot-password",
    page: ForgotPasswordRoutePage,
    behaviour: ForgotPasswordRouteBehaviour,
  });
}

admin.router
  .register({ path: "/components", page: ComponentsPlaygroundPage })
  .register({ path: "/components-playground", page: ComponentsPlaygroundPage })
  .register({ path: "/dashboard", page: DashboardPage, behaviour: DashboardBehaviour });

admin.start();

if (import.meta.hot) {
  import.meta.hot.dispose(() => admin.destroy());
}
