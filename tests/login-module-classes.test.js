import { beforeEach, describe, expect, it, vi } from "vitest";
import { LoginPage } from "../apps/demo-admin/src/pages/auth/login.js";
import { AuthService } from "../apps/demo-admin/src/services/auth/auth.service.js";

const loginConfig = {
  app: { name: "Test Admin", documentTitle: "Sign In" },
  assets: { iconSprite: "/icons.svg" },
  auth: {
    login: {
      enabled: true,
      variant: "v1",
      branding: { headline: "Test headline", features: [] },
      email: { name: "email", label: "Email", placeholder: "Email" },
      password: { name: "password", label: "Password", placeholder: "Password" },
      submitLabel: "Sign In",
    },
  },
};

describe("LoginPage class", () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="app"></div>';
  });

  it("renders the existing login structure and returns its page element", () => {
    const root = document.querySelector("#app");
    const page = new LoginPage(root, loginConfig).render();

    expect(page).toBeInstanceOf(HTMLElement);
    expect(root.childElementCount).toBe(0);
    root.append(page);
    expect(page).toBe(root.firstElementChild);
    expect(page.dataset.adminUiPage).toBe("auth-login");
    expect(page.querySelector("#loginForm")).not.toBeNull();
    expect(page.querySelector("#emailAddress")).not.toBeNull();
    expect(page.querySelector("#password")).not.toBeNull();
    expect(page.querySelector("#btnLogin").textContent).toBe("Sign In");
  });

  it("continues to render the configured V5 variant", () => {
    const config = structuredClone(loginConfig);
    config.auth.login.variant = "v5";
    const page = new LoginPage(document.querySelector("#app"), config).render();

    expect(page.dataset.adminUiVariant).toBe("v5");
  });
});

describe("AuthService class", () => {
  it("delegates the configured login endpoint and maps the HTTP response", async () => {
    const post = vi.fn().mockResolvedValue({
      httpStatus: 200,
      response: { backend: "raw-response" },
    });
    const mapper = vi.fn().mockReturnValue({ type: "success" });
    const service = new AuthService({
      client: { post },
      applicationConfig: {
        api: { baseUrl: "https://backend.example", endpoints: { login: "/login" } },
      },
      authenticationConfig: { strategy: "backend", credentials: "include" },
      responseMapper: mapper,
    });
    const credentials = { email: "user@example.com", password: "secret" };

    await expect(service.login(credentials)).resolves.toEqual({ type: "success" });
    expect(post).toHaveBeenCalledWith("/login", credentials, {
      baseURL: "https://backend.example",
      credentials: "include",
    });
    expect(mapper).toHaveBeenCalledWith({
      httpStatus: 200,
      response: { backend: "raw-response" },
    });
  });
});
