/**
 * Login page controller.
 *
 * This file coordinates the Login UI with the Host Application service.
 * It does not call fetch/apiClient and does not inspect backend response fields.
 */
import { login } from "../../services/auth/auth.service.js";

function showFeedback(element, message, type = "danger") {
  if (!element) return;
  element.className = `alert alert-${type} mt-2`;
  element.textContent = String(message ?? "");
  element.hidden = !message;
}

function safeRedirect(candidate, fallback = "/dashboard") {
  try {
    const target = new URL(candidate || fallback, window.location.origin);
    // Do not allow a backend response to redirect the admin UI to an arbitrary origin.
    if (target.origin !== window.location.origin) return fallback;
    return target.pathname + target.search + target.hash;
  } catch {
    return fallback;
  }
}

function getBrowserCoordinates() {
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

export function initializeLoginController(page, options = {}) {
  const form = page?.querySelector("#loginForm");
  const emailInput = page?.querySelector("#emailAddress");
  const passwordInput = page?.querySelector("#password");
  const submitButton = page?.querySelector("#btnLogin");
  const feedback = page?.querySelector("#loginFeedback");

  if (!form || !emailInput || !passwordInput || !submitButton) {
    throw new Error("Login UI is missing required form elements.");
  }

  const defaultLabel = submitButton.textContent;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    showFeedback(feedback, "");

    if (!form.reportValidity()) return;

    const credentials = {
      email: emailInput.value.trim(),
      // Never trim passwords; spaces may be part of a valid password.
      password: passwordInput.value,
    };

    submitButton.disabled = true;
    submitButton.textContent = options.loadingLabel ?? "Please wait...";

    try {
      const coordinates = await getBrowserCoordinates();
      const result = await login({
        ...credentials,
        ...coordinates,
        geoLocation: "NA",
      });

      if (result.type === "success") {
        const destination = safeRedirect(
          result.redirectUrl,
          options.successRedirect ?? "/dashboard",
        );
        window.location.assign(destination);
        return;
      }

      if (result.type === "otp") {
        showFeedback(
          feedback,
          result.message || "OTP verification is required.",
          "info",
        );

        // Host Application can listen for this event and open its OTP UI.
        page.dispatchEvent(new CustomEvent("admin-ui:otp-required", {
          bubbles: true,
          detail: result,
        }));
        return;
      }

      showFeedback(feedback, result.message || "Login failed.");
    } catch (error) {
      showFeedback(
        feedback,
        error?.message || "Unable to connect to the server. Please try again.",
      );
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = defaultLabel;
    }
  });

  return {
    destroy() {
      // The current page renderer replaces the page node on navigation.
      // Removing that node also releases this listener and its references.
    },
  };
}
