/**
 * LoginController coordinates the Login Page with Host Application services.
 * It owns form listeners and login submission behaviour.
 */
export class LoginController {
  constructor(page, { authService, ...options } = {}) {
    if (!page) throw new TypeError("A rendered Login Page is required.");
    if (!authService || typeof authService.login !== "function") {
      throw new TypeError("LoginController requires an AuthService instance.");
    }

    this.page = page;
    this.authService = authService;
    this.options = options;
    this.listenerController = new AbortController();
    this.form = page.querySelector("#loginForm");
    this.emailInput = page.querySelector("#emailAddress");
    this.passwordInput = page.querySelector("#password");
    this.submitButton = page.querySelector("#btnLogin");
    this.feedback = page.querySelector("#loginFeedback");
    this.defaultLabel = this.submitButton?.textContent ?? "Sign In";
  }

  initialize() {
    if (!this.form || !this.emailInput || !this.passwordInput || !this.submitButton) {
      throw new Error("Login UI is missing required form elements.");
    }

    this.form.addEventListener("submit", (event) => this.handleSubmit(event), {
      signal: this.listenerController.signal,
    });

    return this;
  }

  showFeedback(element, message, type = "danger") {
    if (!element) return;
    element.className = `alert alert-${type} mt-2`;
    element.textContent = String(message ?? "");
    element.hidden = !message;
  }

  safeRedirect(candidate, fallback = "/dashboard") {
    try {
      const target = new URL(candidate || fallback, window.location.origin);
      if (target.origin !== window.location.origin) return fallback;
      return target.pathname + target.search + target.hash;
    } catch {
      return fallback;
    }
  }

  getBrowserCoordinates() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Your browser does not support location access."));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        ({ coords }) => resolve({
          latitude: coords.latitude,
          longitude: coords.longitude,
        }),
        () => reject(new Error("Location permission is required to sign in. Please allow location access and try again.")),
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
      );
    });
  }

  async handleSubmit(event) {
    event.preventDefault();
    this.showFeedback(this.feedback, "");

    if (!this.form.reportValidity()) return;

    const credentials = {
      email: this.emailInput.value.trim(),
      // Never trim passwords; spaces may be part of a valid password.
      password: this.passwordInput.value,
    };

    this.submitButton.disabled = true;
    this.submitButton.textContent = this.options.loadingLabel ?? "Please wait...";

    try {
      const coordinates = await this.getBrowserCoordinates();
      if (this.listenerController.signal.aborted) return;

      const result = await this.authService.login({
        ...credentials,
        ...coordinates,
        geoLocation: "NA",
      });

      if (this.listenerController.signal.aborted) return;

      if (result.type === "success") {
        const destination = this.safeRedirect(
          result.redirectUrl,
          this.options.successRedirect ?? "/dashboard",
        );
        window.location.assign(destination);
        return;
      }

      if (result.type === "otp") {
        this.showFeedback(this.feedback, result.message || "OTP verification is required.", "info");
        this.page.dispatchEvent(new CustomEvent("admin-ui:otp-required", {
          bubbles: true,
          detail: result,
        }));
        return;
      }

      this.showFeedback(this.feedback, result.message || "Login failed.");
    } catch (error) {
      if (!this.listenerController.signal.aborted) {
        this.showFeedback(
          this.feedback,
          error?.message || "Unable to connect to the server. Please try again.",
        );
      }
    } finally {
      if (!this.listenerController.signal.aborted) {
        this.submitButton.disabled = false;
        this.submitButton.textContent = this.defaultLabel;
      }
    }
  }

  destroy() {
    this.listenerController.abort();
    this.page = null;
    this.authService = null;
    this.form = null;
    this.emailInput = null;
    this.passwordInput = null;
    this.submitButton = null;
    this.feedback = null;
  }
}

export default LoginController;
