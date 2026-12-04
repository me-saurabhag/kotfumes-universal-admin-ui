/**
 * Generic Auth Form controller.
 *
 * Backend endpoints and response schemas are deliberately not assumed here.
 * The Host Application listens for the emitted event and owns the API call.
 */
export class AuthFormController {
  constructor(page, { kind, eventName, loadingLabel = "Please wait..." } = {}) {
    if (!page) throw new TypeError("A rendered authentication Page is required.");
    if (!["register", "forgot-password"].includes(kind)) {
      throw new TypeError("AuthFormController kind must be register or forgot-password.");
    }
    this.page = page;
    this.kind = kind;
    this.eventName = eventName ?? (kind === "register"
      ? "admin-ui:register-submit"
      : "admin-ui:forgot-password-submit");
    this.loadingLabel = loadingLabel;
    this.abortController = new AbortController();
    this.form = page.querySelector("form[data-auth-form]");
    this.submitButton = this.form?.querySelector('button[type="submit"]');
    this.feedback = page.querySelector(".uaui-auth-feedback");
    this.defaultLabel = this.submitButton?.textContent ?? "";
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  initialize() {
    if (!this.form || !this.submitButton || !this.feedback) {
      throw new Error(`The ${this.kind} UI is missing required form elements.`);
    }
    this.form.addEventListener("submit", this.handleSubmit, {
      signal: this.abortController.signal,
    });
    return this;
  }

  showFeedback(message, type = "danger") {
    this.feedback.className = `alert alert-${type} uaui-auth-feedback`;
    this.feedback.textContent = String(message ?? "");
    this.feedback.hidden = !message;
  }

  setLoading(loading) {
    this.submitButton.disabled = Boolean(loading);
    this.submitButton.setAttribute("aria-busy", String(Boolean(loading)));
    this.submitButton.textContent = loading ? this.loadingLabel : this.defaultLabel;
  }

  handleSubmit(event) {
    event.preventDefault();
    this.showFeedback("");
    if (!this.form.reportValidity()) return;

    if (this.kind === "forgot-password") {
      const password = this.form.elements.namedItem("password")?.value ?? "";
      const confirmation = this.form.elements.namedItem("password_confirmation")?.value ?? "";
      if (password !== confirmation) {
        this.showFeedback("The password and confirmation do not match.");
        this.form.elements.namedItem("password_confirmation")?.focus();
        return;
      }
    }

    const values = Object.fromEntries(new FormData(this.form).entries());
    const handled = this.page.dispatchEvent(new CustomEvent(this.eventName, {
      bubbles: true,
      cancelable: true,
      detail: {
        kind: this.kind,
        values,
        formData: new FormData(this.form),
        variant: this.page.dataset.adminUiVariant,
        setLoading: (loading) => this.setLoading(loading),
        showFeedback: (message, type) => this.showFeedback(message, type),
      },
    }));

    if (handled) {
      this.showFeedback(
        "This form is ready, but no Host Application handler is connected yet.",
        "warning",
      );
    }
  }

  destroy() {
    if (!this.abortController.signal.aborted) this.abortController.abort();
  }
}

export default AuthFormController;
