import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { AuthPageRenderer } from "../apps/demo-admin/src/pages/auth/auth-page-renderer.js";
import { AuthFormController } from "../apps/demo-admin/src/pages/auth/auth-form-controller.js";

const appConfig = { app: { name: "Test Admin", logo: "https://example.com/logo.svg" } };

function registerConfig(variant = "v1") {
  return {
    variant,
    title: "Create Account",
    welcomeTitle: "Create Account",
    welcomeDescription: "Join us",
    fields: {
      name: { name: "name", label: "Full Name" },
      email: { name: "email", label: "Email", },
      mobile: { name: "mobileNumber", label: "Mobile" },
      countryCode: {
        name: "countryCode", defaultCountry: "IN",
        options: [{ code: "91", region: "IN", name: "India" }],
      },
      referral: { enabled: true, name: "refCode", required: false },
    },
  };
}

function forgotConfig(variant = "v1") {
  return {
    variant,
    title: "Reset Password",
    email: { name: "email" },
    password: { name: "password", minLength: 8 },
    passwordConfirmation: { name: "password_confirmation" },
  };
}

describe("Registration and Forgot Password pages", () => {
  let root;

  beforeEach(() => {
    root = document.createElement("div");
    document.body.append(root);
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  it.each(["v1", "v2", "v3", "v4"])("renders registration variant %s", (variant) => {
    const page = AuthPageRenderer.AuthPageRenderer.AuthPageRenderer.renderAuthPage(root, {
      kind: "register", pageConfig: registerConfig(variant), appConfig,
    });
    expect(page.dataset.adminUiVariant).toBe(variant);
    expect(page.querySelector("#registerForm")).not.toBeNull();
    expect(page.querySelector('[name="refCode"]').required).toBe(false);
    expect(page.querySelector('[name="countryCode"]').value).toBe("91");
  });

  it.each(["v1", "v2", "v3", "v4"])("renders password reset variant %s", (variant) => {
    const page = AuthPageRenderer.AuthPageRenderer.AuthPageRenderer.renderAuthPage(root, {
      kind: "forgot-password", pageConfig: forgotConfig(variant), appConfig,
    });
    expect(page.dataset.adminUiVariant).toBe(variant);
    expect(page.querySelector("#forgotPasswordForm")).not.toBeNull();
    expect(page.querySelector('[name="password"]').minLength).toBe(8);
    expect(page.querySelector('[name="password_confirmation"]')).not.toBeNull();
  });

  it("rejects unsupported visual variants", () => {
    expect(() => AuthPageRenderer.AuthPageRenderer.AuthPageRenderer.renderAuthPage(root, {
      kind: "register", pageConfig: registerConfig("v5"), appConfig,
    })).toThrow(/Choose v1, v2, v3 or v4/);
  });

  it("dispatches registration data without assuming an API endpoint", () => {
    const page = AuthPageRenderer.AuthPageRenderer.AuthPageRenderer.renderAuthPage(root, {
      kind: "register", pageConfig: registerConfig(), appConfig,
    });
    const controller = new AuthFormController(page, { kind: "register" }).initialize();
    let submitted;
    page.addEventListener("admin-ui:register-submit", (event) => {
      event.preventDefault();
      submitted = event.detail.values;
    });
    page.querySelector('[name="name"]').value = "A User";
    page.querySelector('[name="email"]').value = "a@example.com";
    page.querySelector('[name="mobileNumber"]').value = "9876543210";
    page.querySelector("#registerForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    expect(submitted.name).toBe("A User");
    expect(submitted.email).toBe("a@example.com");
    controller.destroy();
  });

  it("blocks mismatched password confirmation", () => {
    const page = AuthPageRenderer.AuthPageRenderer.AuthPageRenderer.renderAuthPage(root, {
      kind: "forgot-password", pageConfig: forgotConfig(), appConfig,
    });
    const controller = new AuthFormController(page, { kind: "forgot-password" }).initialize();
    const form = page.querySelector("#forgotPasswordForm");
    form.querySelector('[name="email"]').value = "a@example.com";
    form.querySelector('[name="password"]').value = "password-one";
    form.querySelector('[name="password_confirmation"]').value = "password-two";
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    expect(page.querySelector("#forgot-passwordFeedback").textContent).toMatch(/do not match/i);
    controller.destroy();
  });
});
