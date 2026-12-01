const createElement = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
};

const appendText = (parent, tag, className, text) => {
  const element = createElement(tag, className, text);
  parent.append(element);
  return element;
};

function createFeature(feature) {
  const item = createElement("article", "uaui-feature");
  const marker = createElement("span", "uaui-feature-marker", "✓");
  marker.setAttribute("aria-hidden", "true");
  const copy = createElement("div", "uaui-feature-copy");
  appendText(copy, "h2", "uaui-feature-title", feature.title ?? "");
  appendText(copy, "p", "uaui-feature-description", feature.description ?? "");
  item.append(marker, copy);
  return item;
}

function createField({ id, name, label, placeholder, type = "text", autocomplete }) {
  const wrapper = createElement("div", "uaui-field");
  const labelElement = createElement("label", "form-label", label);
  labelElement.htmlFor = id;

  const input = createElement("input", "form-control uaui-input");
  input.id = id;
  input.name = name;
  input.type = type;
  input.placeholder = placeholder ?? "";
  input.autocomplete = autocomplete;
  input.required = true;

  wrapper.append(labelElement, input);
  return { wrapper, input };
}

/**
 * Render the first login visual variant.
 * Authentication is deliberately delegated to the host application/API.
 */
export function renderLoginPage(root, config) {
  const login = config?.auth?.login;
  if (!root || !login) {
    throw new TypeError("A root element and auth.login configuration are required.");
  }

  if (login.variant !== "v1") {
    throw new Error(
      `Login variant "${login.variant}" is not implemented yet. Use "v1" for now.`,
    );
  }

  const page = createElement("main", "uaui-auth uaui-auth-v1");
  page.setAttribute("data-uaui-page", "login");
  page.setAttribute("data-uaui-variant", "v1");

  const brandPanel = createElement("section", "uaui-auth-brand");
  brandPanel.setAttribute("aria-label", "Application information");

  const brandContent = createElement("div", "uaui-auth-brand-content");
  const brand = createElement("a", "uaui-auth-brand-name", config.app?.name ?? "Admin UI");
  brand.href = "#";
  brand.addEventListener("click", (event) => event.preventDefault());
  brandContent.append(brand);

  appendText(brandContent, "h1", "uaui-auth-headline", login.branding?.headline ?? "");
  appendText(brandContent, "span", "uaui-auth-headline-accent", login.branding?.headlineAccent ?? "");
  appendText(brandContent, "p", "uaui-auth-description", login.branding?.description ?? "");

  const featureList = createElement("div", "uaui-feature-list");
  for (const feature of login.branding?.features ?? []) {
    featureList.append(createFeature(feature));
  }
  brandContent.append(featureList);

  const copyright = (login.branding?.copyright ?? "© {year}").replace(
    "{year}",
    String(new Date().getFullYear()),
  );
  appendText(brandContent, "p", "uaui-auth-copyright", copyright);
  brandPanel.append(brandContent);

  const formPanel = createElement("section", "uaui-auth-form-panel");
  const card = createElement("div", "uaui-login-card");
  const mobileBrand = createElement("div", "uaui-mobile-brand", config.app?.name ?? "Admin UI");
  card.append(mobileBrand);

  appendText(card, "p", "uaui-eyebrow", "ACCOUNT ACCESS");
  appendText(card, "h2", "uaui-login-title", login.welcomeTitle ?? login.title ?? "Sign In");
  appendText(card, "p", "uaui-login-subtitle", login.welcomeDescription ?? "");

  const form = createElement("form", "uaui-login-form");
  form.noValidate = false;
  form.method = String(login.method ?? "POST").toLowerCase() === "get" ? "get" : "post";
  if (login.action) form.action = login.action;

  const emailField = createField({
    id: "uaui-login-email",
    name: login.email?.name ?? "email",
    label: login.email?.label ?? "Email Address",
    placeholder: login.email?.placeholder,
    type: "email",
    autocomplete: "username",
  });

  const passwordField = createField({
    id: "uaui-login-password",
    name: login.password?.name ?? "password",
    label: login.password?.label ?? "Password",
    placeholder: login.password?.placeholder,
    type: "password",
    autocomplete: "current-password",
  });

  const passwordControl = createElement("div", "uaui-password-control");
  passwordControl.append(passwordField.input);
  const toggle = createElement("button", "uaui-password-toggle", "Show");
  toggle.type = "button";
  toggle.setAttribute("aria-controls", passwordField.input.id);
  toggle.setAttribute("aria-pressed", "false");
  toggle.addEventListener("click", () => {
    const visible = passwordField.input.type === "password";
    passwordField.input.type = visible ? "text" : "password";
    toggle.textContent = visible ? "Hide" : "Show";
    toggle.setAttribute("aria-pressed", String(visible));
  });
  passwordControl.append(toggle);
  passwordField.wrapper.append(passwordControl);

  form.append(emailField.wrapper, passwordField.wrapper);

  const options = createElement("div", "uaui-login-options");
  if (login.showRememberMe) {
    const rememberLabel = createElement("label", "uaui-remember");
    const remember = createElement("input", "form-check-input");
    remember.type = "checkbox";
    remember.name = "remember";
    rememberLabel.append(remember, document.createTextNode(login.rememberMeLabel ?? "Remember me"));
    options.append(rememberLabel);
  }
  if (login.showForgotPassword) {
    const forgot = createElement("a", "uaui-text-link", login.forgotPasswordLabel ?? "Forgot Password?");
    forgot.href = login.forgotPasswordUrl || "#";
    options.append(forgot);
  }
  if (options.childElementCount) form.append(options);

  const submit = createElement("button", "btn uaui-submit", login.submitLabel ?? "Sign In");
  submit.type = "submit";
  form.append(submit);

  const feedback = createElement("div", "uaui-form-feedback");
  feedback.hidden = true;
  feedback.setAttribute("role", "status");
  form.append(feedback);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    feedback.textContent =
      "Login form is ready. Connect an authentication API to enable sign-in.";
    feedback.hidden = false;
  });

  card.append(form);

  if (login.showSocialLogin && login.socialLogin?.enabled !== false) {
    const divider = createElement("div", "uaui-divider");
    appendText(divider, "span", "", "or continue with");
    card.append(divider);

    const social = createElement("a", "btn uaui-social-button", login.socialLogin?.label ?? "Continue with Google");
    social.href = login.socialLogin?.url || "#";
    if (!login.socialLogin?.url) {
      social.addEventListener("click", (event) => {
        event.preventDefault();
        feedback.textContent = "Social sign-in is not configured yet.";
        feedback.hidden = false;
      });
    }
    card.append(social);
  }

  if (login.showRegisterLink) {
    const register = createElement("p", "uaui-register");
    register.append(document.createTextNode(login.registerPrompt ?? "Don't have an account? "));
    const link = createElement("a", "uaui-text-link", login.registerLabel ?? "Create Account");
    link.href = login.registerUrl || "#";
    register.append(link);
    card.append(register);
  }

  formPanel.append(card);
  page.append(brandPanel, formPanel);
  root.replaceChildren(page);
  document.title = login.title
    ? `${login.title} — ${config.app?.name ?? "Admin UI"}`
    : config.app?.documentTitle ?? "Admin UI";

  return page;
}
