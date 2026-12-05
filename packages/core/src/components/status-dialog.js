/**
 * StatusDialog
 *
 * Bootstrap 5 modal presentation for common operation states.
 * The host application owns business operations and supplies callbacks.
 */
import { Modal } from "bootstrap";

const TYPES = ["success", "failed", "pending", "warning", "location"];
const ICONS = {
  success: [["path", { d: "m7 12 3 3 7-7" }]],
  failed: [["path", { d: "M8 8l8 8M16 8 8 16" }]],
  pending: [["circle", { cx: "12", cy: "12", r: "8" }], ["path", { d: "M12 7v5l3 2" }]],
  warning: [["path", { d: "M12 8v5m0 3h.01" }], ["path", { d: "M10.3 4.6 2.9 17.4A1.8 1.8 0 0 0 4.5 20h15a1.8 1.8 0 0 0 1.6-2.6L13.7 4.6a2 2 0 0 0-3.4 0Z" }]],
  location: [["path", { d: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" }], ["circle", { cx: "12", cy: "10", r: "2.5" }]],
};

export default class StatusDialog {
  

static this.#makeIcon(type) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  for (const [tag, attrs] of ICONS[type] || ICONS.success) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    svg.append(node);
  }
  return svg;
}

  static modal = null;
  static timeout = null;
  static pendingConfig = null;
  static element = null;

  static success({ title = "Congratulations!", message = "", isCancellable = false, autoClose = null, onOk = null } = {}) {
    this.#show({ type: "success", title, message, isCancellable, autoClose, primaryButton: { text: "OK", callback: onOk } });
  }

  static location({ title = "Allow Location Permission!", message = "Enable location access to secure your transactions and protect your account from unauthorized access.", isCancellable = false, autoClose = null, onOk = null } = {}) {
    this.#show({ type: "location", title, message, isCancellable, autoClose, primaryButton: { text: "OK", callback: onOk } });
  }

  static failed({ title = "Error", message = "Transaction Failed", isCancellable = false, autoClose = null, onOk = null } = {}) {
    this.#show({ type: "failed", title, message, isCancellable, autoClose, primaryButton: { text: "OK", callback: onOk } });
  }

  static pending({ title = "Transaction Accepted", message = "", isCancellable = false, autoClose = null, onOk = null } = {}) {
    this.#show({ type: "pending", title, message, isCancellable, autoClose, primaryButton: { text: "OK", callback: onOk } });
  }

  static warning({
    title = "Duplicate Session Detected",
    message = "An active session already exists. Do you want to delete your previous sessions before creating a new one?",
    isCancellable = true, onYes = null, onCancel = null, yesText = "Yes", cancelText = "Cancel",
  } = {}) {
    this.#show({
      type: "warning", title, message, isCancellable,
      primaryButton: { text: yesText, callback: onYes },
      secondaryButton: { text: cancelText, callback: onCancel },
    });
  }

  static dismiss() {
    this.#clearTimeout();
    this.pendingConfig = null;
    if (this.modal && this.element?.classList.contains("show")) this.modal.hide();
  }

  static #show(config) {
    const element = document.getElementById("admin-ui-status-dialog");
    if (!element) {
      console.warn("StatusDialog: add the StatusDialog modal markup to the page before calling it.");
      return;
    }
    this.element = element;
    this.#clearTimeout();

    if (this.modal && element.classList.contains("show")) {
      this.pendingConfig = config;
      element.addEventListener("hidden.bs.modal", () => {
        const next = this.pendingConfig;
        this.pendingConfig = null;
        if (next) this.#present(next);
      }, { once: true });
      this.modal.hide();
      return;
    }
    this.#present(config);
  }

  static #present(config) {
    const element = this.element;
    if (!element) return;
    const type = TYPES.includes(config.type) ? config.type : "success";
    const content = element.querySelector("[data-status-content]");
    const title = element.querySelector("[data-status-title]");
    const message = element.querySelector("[data-status-message]");
    const icon = element.querySelector("[data-status-icon]");

    content?.classList.remove(...TYPES.map((name) => `rai-status-dialog-${name}`));
    content?.classList.add(`rai-status-dialog-${type}`);
    if (title) title.textContent = config.title ?? "";
    if (message) {
      message.textContent = config.message ?? "";
      message.hidden = !String(config.message ?? "").trim();
    }
    if (icon) {
      const gif = icon.querySelector("[data-status-gif]");
      const gifUrl = gif?.dataset[`gif${type.charAt(0).toUpperCase()}${type.slice(1)}`];
      if (gif && gifUrl) {
        gif.src = gifUrl;
        gif.alt = `${type} status`;
        icon.setAttribute("aria-label", `${type} status`);
      } else {
        icon.replaceChildren(this.this.#makeIcon(type));
        icon.setAttribute("aria-label", `${type} status`);
      }
    }

    this.#configureButton(element.querySelector("[data-status-primary]"), config.primaryButton);
    this.#configureButton(element.querySelector("[data-status-secondary]"), config.secondaryButton);

    this.modal = Modal.getOrCreateInstance(element, {
      backdrop: config.isCancellable ? true : "static",
      keyboard: Boolean(config.isCancellable),
      focus: true,
    });
    this.modal._config.backdrop = config.isCancellable ? true : "static";
    this.modal._config.keyboard = Boolean(config.isCancellable);
    element.addEventListener("hidden.bs.modal", () => this.#clearTimeout(), { once: true });
    this.modal.show();

    if (Number.isFinite(config.autoClose) && config.autoClose > 0) {
      this.timeout = window.setTimeout(() => this.dismiss(), config.autoClose);
    }
  }

  static #configureButton(button, config) {
    if (!button) return;
    button.onclick = null;
    button.hidden = !config;
    if (!config) return;
    button.textContent = config.text ?? "OK";
    button.onclick = () => {
      const callback = config.callback;
      if (config.dismiss !== false) this.dismiss();
      if (typeof callback === "function") callback();
    };
  }

  static #clearTimeout() {
    if (this.timeout !== null) {
      window.clearTimeout(this.timeout);
      this.timeout = null;
    }
  }
}
export default class StatusDialog {
static this.#makeIcon(type) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  for (const [tag, attrs] of ICONS[type] || ICONS.success) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    svg.append(node);
  }
  return svg;
}

  static modal = null;
  static timeout = null;
  static pendingConfig = null;
  static element = null;

  static success({ title = "Congratulations!", message = "", isCancellable = false, autoClose = null, onOk = null } = {}) {
    this.#show({ type: "success", title, message, isCancellable, autoClose, primaryButton: { text: "OK", callback: onOk } });
  }

  static location({ title = "Allow Location Permission!", message = "Enable location access to secure your transactions and protect your account from unauthorized access.", isCancellable = false, autoClose = null, onOk = null } = {}) {
    this.#show({ type: "location", title, message, isCancellable, autoClose, primaryButton: { text: "OK", callback: onOk } });
  }

  static failed({ title = "Error", message = "Transaction Failed", isCancellable = false, autoClose = null, onOk = null } = {}) {
    this.#show({ type: "failed", title, message, isCancellable, autoClose, primaryButton: { text: "OK", callback: onOk } });
  }

  static pending({ title = "Transaction Accepted", message = "", isCancellable = false, autoClose = null, onOk = null } = {}) {
    this.#show({ type: "pending", title, message, isCancellable, autoClose, primaryButton: { text: "OK", callback: onOk } });
  }

  static warning({
    title = "Duplicate Session Detected",
    message = "An active session already exists. Do you want to delete your previous sessions before creating a new one?",
    isCancellable = true, onYes = null, onCancel = null, yesText = "Yes", cancelText = "Cancel",
  } = {}) {
    this.#show({
      type: "warning", title, message, isCancellable,
      primaryButton: { text: yesText, callback: onYes },
      secondaryButton: { text: cancelText, callback: onCancel },
    });
  }

  static dismiss() {
    this.#clearTimeout();
    this.pendingConfig = null;
    if (this.modal && this.element?.classList.contains("show")) this.modal.hide();
  }

  static #show(config) {
    const element = document.getElementById("admin-ui-status-dialog");
    if (!element) {
      console.warn("StatusDialog: add the StatusDialog modal markup to the page before calling it.");
      return;
    }
    this.element = element;
    this.#clearTimeout();

    if (this.modal && element.classList.contains("show")) {
      this.pendingConfig = config;
      element.addEventListener("hidden.bs.modal", () => {
        const next = this.pendingConfig;
        this.pendingConfig = null;
        if (next) this.#present(next);
      }, { once: true });
      this.modal.hide();
      return;
    }
    this.#present(config);
  }

  static #present(config) {
    const element = this.element;
    if (!element) return;
    const type = TYPES.includes(config.type) ? config.type : "success";
    const content = element.querySelector("[data-status-content]");
    const title = element.querySelector("[data-status-title]");
    const message = element.querySelector("[data-status-message]");
    const icon = element.querySelector("[data-status-icon]");

    content?.classList.remove(...TYPES.map((name) => `rai-status-dialog-${name}`));
    content?.classList.add(`rai-status-dialog-${type}`);
    if (title) title.textContent = config.title ?? "";
    if (message) {
      message.textContent = config.message ?? "";
      message.hidden = !String(config.message ?? "").trim();
    }
    if (icon) {
      const gif = icon.querySelector("[data-status-gif]");
      const gifUrl = gif?.dataset[`gif${type.charAt(0).toUpperCase()}${type.slice(1)}`];
      if (gif && gifUrl) {
        gif.src = gifUrl;
        gif.alt = `${type} status`;
        icon.setAttribute("aria-label", `${type} status`);
      } else {
        icon.replaceChildren(this.this.#makeIcon(type));
        icon.setAttribute("aria-label", `${type} status`);
      }
    }

    this.#configureButton(element.querySelector("[data-status-primary]"), config.primaryButton);
    this.#configureButton(element.querySelector("[data-status-secondary]"), config.secondaryButton);

    this.modal = Modal.getOrCreateInstance(element, {
      backdrop: config.isCancellable ? true : "static",
      keyboard: Boolean(config.isCancellable),
      focus: true,
    });
    this.modal._config.backdrop = config.isCancellable ? true : "static";
    this.modal._config.keyboard = Boolean(config.isCancellable);
    element.addEventListener("hidden.bs.modal", () => this.#clearTimeout(), { once: true });
    this.modal.show();

    if (Number.isFinite(config.autoClose) && config.autoClose > 0) {
      this.timeout = window.setTimeout(() => this.dismiss(), config.autoClose);
    }
  }

  static #configureButton(button, config) {
    if (!button) return;
    button.onclick = null;
    button.hidden = !config;
    if (!config) return;
    button.textContent = config.text ?? "OK";
    button.onclick = () => {
      const callback = config.callback;
      if (config.dismiss !== false) this.dismiss();
      if (typeof callback === "function") callback();
    };
  }

  static #clearTimeout() {
    if (this.timeout !== null) {
      window.clearTimeout(this.timeout);
      this.timeout = null;
    }
  }
}
