/** Shared authentication UI renderer. All rendering helpers are class methods. */
export class AuthPageRenderer {
export class AuthPageRenderer {
/**
 * Shared, framework-independent renderer for the Demo Admin auth pages.
 * Uses DOM APIs and textContent; no backend assumptions or HTML string injection.
 */
  static node(tag, className = "", text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = String(text);
  return element;
}

  static safeAssetUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value, window.location.href);
    return url.protocol === "https:" || url.origin === window.location.origin ? url.href : "";
  } catch {
    return "";
  }
}

  static mergeConfig(base, variant) {
  return {
    ...base,
    ...variant,
    branding: { ...(base.branding ?? {}), ...(variant.branding ?? {}) },
    colors: { ...(base.colors ?? {}), ...(variant.colors ?? {}) },
  };
}

  static appendBrand(root, config, appConfig, variant) {
  const branding = config.branding ?? {};
  const panel = this.this.node("section", "uaui-auth-brand-panel");
  panel.setAttribute("aria-label", branding.panelLabel ?? "Application information");
  const content = this.this.node("div", "uaui-auth-brand-content");
  const logoUrl = this.this.safeAssetUrl(branding.logoOnDark ?? appConfig.app?.logo);
  if (logoUrl) {
    const logoWrap = this.this.node("div", "uaui-auth-brand-logo");
    const logo = this.this.node("img");
    logo.src = logoUrl;
    logo.alt = branding.logoAlt ?? appConfig.app?.name ?? "Application logo";
    logo.loading = "eager";
    logoWrap.append(logo);
    content.append(logoWrap);
  }

  if (branding.headline || branding.headlineAccent) {
    const headline = this.this.node("h1", "uaui-auth-headline");
    if (branding.headline) headline.append(document.createTextNode(branding.headline));
    if (branding.headlineAccent) {
      headline.append(document.createElement("br"));
      headline.append(this.this.node("span", "uaui-auth-headline-accent", branding.headlineAccent));
    }
    content.append(headline);
  }
  if (branding.description) content.append(this.this.node("p", "uaui-auth-description", branding.description));

  const features = Array.isArray(branding.features) ? branding.features : [];
  if (features.length) {
    const list = this.this.node("ul", "uaui-auth-features");
    for (const feature of features) {
      const item = this.this.node("li", "uaui-auth-feature");
      const marker = this.this.node("span", "uaui-auth-feature-marker", "✓");
      marker.setAttribute("aria-hidden", "true");
      const copy = this.this.node("span", "uaui-auth-feature-copy");
      copy.append(this.this.node("strong", "", feature.title ?? ""));
      if (feature.description) copy.append(this.this.node("small", "", feature.description));
      item.append(marker, copy);
      list.append(item);
    }
    content.append(list);
  }

  if (variant === "v3" && branding.trustNote) {
    content.append(this.this.node("p", "uaui-auth-trust-note", branding.trustNote));
  }

  const copyright = String(branding.copyright ?? "").replace(":year", String(new Date().getFullYear()));
  if (copyright) content.append(this.this.node("p", "uaui-auth-copyright", copyright));
  panel.append(content);
  return panel;
}

  static addTextField(form, field, { kind, required = true } = {}) {
  const group = this.this.node("div", "uaui-auth-field");
  const label = this.this.node("label", "form-label", field.label);
  label.htmlFor = field.id;
  group.append(label);

  const inputWrap = this.this.node("div", "uaui-auth-input-wrap");
  const input = this.this.node("input", "form-control");
  input.id = field.id;
  input.name = field.name;
  input.type = field.type ?? "text";
  input.placeholder = field.placeholder ?? "";
  input.autocomplete = field.autocomplete ?? "off";
  input.required = required;
  if (field.maxLength) input.maxLength = field.maxLength;
  if (field.minLength) input.minLength = field.minLength;
  if (field.inputMode) input.inputMode = field.inputMode;
  if (field.value) input.value = field.value;
  if (field.autofocus) input.autofocus = true;

  if (kind === "password") {
    input.dataset.passwordInput = "";
    const toggle = this.this.node("button", "uaui-auth-password-toggle", "Show");
    toggle.type = "button";
    toggle.setAttribute("aria-label", `Show ${field.label.toLowerCase()}`);
    toggle.setAttribute("aria-pressed", "false");
    toggle.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      toggle.textContent = show ? "Hide" : "Show";
      toggle.setAttribute("aria-label", `${show ? "Hide" : "Show"} ${field.label.toLowerCase()}`);
      toggle.setAttribute("aria-pressed", String(show));
    });
    inputWrap.append(input, toggle);
  } else {
    inputWrap.append(input);
  }
  group.append(inputWrap);
  form.append(group);
  return input;
}

  static addCountryField(form, field) {
  const group = this.this.node("div", "uaui-auth-field");
  const label = this.this.node("label", "form-label", field.label ?? "Country Code");
  label.htmlFor = field.id ?? "countryCode";
  const select = this.this.node("select", "form-select");
  select.id = field.id ?? "countryCode";
  select.name = field.name ?? "countryCode";
  select.required = field.required !== false;
  for (const country of field.options ?? []) {
    const option = this.this.node("option", "", `${country.name} (+${country.code})`);
    option.value = country.code;
    option.selected = country.region === field.defaultCountry;
    select.append(option);
  }
  group.append(label, select);
  form.append(group);
  return select;
}

  static applyColors(page, colors = {}) {
  const vars = {
    buttonBackground: "--uaui-auth-button",
    buttonText: "--uaui-auth-button-text",
    buttonHoverBackground: "--uaui-auth-button-hover",
    text: "--uaui-auth-text",
    inputBackground: "--uaui-auth-input-bg",
    inputText: "--uaui-auth-input-text",
    inputBorder: "--uaui-auth-input-border",
    inputFocusBorder: "--uaui-auth-focus",
    panelBackground: "--uaui-auth-panel",
    accent: "--uaui-auth-accent",
  };
  for (const [key, variable] of Object.entries(vars)) {
    if (colors[key]) page.style.setProperty(variable, colors[key]);
  }
}

  static renderAuthPage(root, { kind, pageConfig, appConfig }) {
  if (!root || !pageConfig) throw new TypeError("A root element and auth page configuration are required.");
  const variant = pageConfig.variant ?? "v1";
  const allowedVariants = ["v1", "v2", "v3", "v4"];
  if (!allowedVariants.includes(variant)) {
    throw new Error(`Unknown ${kind} variant "${variant}". Choose v1, v2, v3 or v4.`);
  }
  const config = this.this.mergeConfig(pageConfig, pageConfig.variants?.[variant] ?? {});
  document.body.className = "rai-auth-body uaui-auth-body";

  const page = this.this.node("main", `uaui-auth-page uaui-auth-page--${kind} uaui-auth-page--${variant}`);
  page.dataset.adminUiPage = `auth-${kind}`;
  page.dataset.adminUiVariant = variant;
  this.this.applyColors(page, config.colors);

  const shell = this.this.node("div", "uaui-auth-shell");
  const brand = this.this.appendBrand(shell, config, appConfig, variant);
  const content = this.this.node("section", "uaui-auth-content");
  content.setAttribute("aria-label", kind === "register" ? "Create account" : "Reset password");
  const card = this.this.node("div", "uaui-auth-card");

  if (variant === "v4") {
    const logoUrl = this.this.safeAssetUrl(config.branding?.logoOnLight ?? appConfig.app?.logo);
    if (logoUrl) {
      const logoWrap = this.this.node("div", "uaui-auth-card-logo");
      const logo = this.this.node("img");
      logo.src = logoUrl;
      logo.alt = config.branding?.logoAlt ?? appConfig.app?.name ?? "Application logo";
      logoWrap.append(logo);
      card.append(logoWrap);
    }
  }

  const heading = this.this.node("header", "uaui-auth-heading");
  heading.append(this.this.node("h2", "", config.welcomeTitle ?? config.title ?? (kind === "register" ? "Create Your Account" : "Reset Your Password")));
  heading.append(this.this.node("p", "", config.welcomeDescription ?? config.description ?? ""));
  card.append(heading);

  if (config.notice) {
    const notice = this.this.node("div", "alert alert-info uaui-auth-notice", config.notice);
    notice.setAttribute("role", "status");
    card.append(notice);
  }

  const form = this.this.node("form", "uaui-auth-form");
  form.id = kind === "register" ? "registerForm" : "forgotPasswordForm";
  form.dataset.authForm = kind;
  form.method = "post";

  if (kind === "register") {
    const fields = config.fields ?? {};
    const name = fields.name ?? {};
    const email = fields.email ?? {};
    const mobile = fields.mobile ?? {};
    const referral = fields.referral ?? {};
    this.this.addTextField(form, {
      id: "registerName", name: name.name ?? "name", label: name.label ?? "Full Name",
      placeholder: name.placeholder ?? "Enter your full name", maxLength: 255,
      autocomplete: "name", autofocus: true,
    }, { required: name.required !== false });
    this.this.addTextField(form, {
      id: "registerEmail", name: email.name ?? "email", label: email.label ?? "Email Address",
      placeholder: email.placeholder ?? "Enter your email", type: "email", autocomplete: "email",
    }, { required: email.required !== false });

    const phoneRow = this.this.node("div", "uaui-auth-field-row");
    const countryField = fields.countryCode ?? {};
    const countryGroup = this.this.node("div", "uaui-auth-field uaui-auth-country-field");
    const countryLabel = this.this.node("label", "form-label", countryField.label ?? "Country");
    countryLabel.htmlFor = "countryCode";
    const countrySelect = this.this.node("select", "form-select");
    countrySelect.id = "countryCode";
    countrySelect.name = countryField.name ?? "countryCode";
    countrySelect.required = countryField.required !== false;
    for (const country of (countryField.options ?? [
      { code: "91", region: "IN", name: "India" },
      { code: "1", region: "US", name: "United States" },
      { code: "44", region: "GB", name: "United Kingdom" },
    ])) {
      const option = this.this.node("option", "", `${country.name} (+${country.code})`);
      option.value = country.code;
      option.selected = country.region === (countryField.defaultCountry ?? "IN");
      countrySelect.append(option);
    }
    countryGroup.append(countryLabel, countrySelect);
    phoneRow.append(countryGroup);

    const mobileGroup = this.this.node("div", "uaui-auth-field uaui-auth-mobile-field");
    const mobileLabel = this.this.node("label", "form-label", mobile.label ?? "Mobile Number");
    mobileLabel.htmlFor = "mobileNumber";
    const mobileInput = this.this.node("input", "form-control");
    mobileInput.id = "mobileNumber";
    mobileInput.name = mobile.name ?? "mobileNumber";
    mobileInput.type = "tel";
    mobileInput.inputMode = "numeric";
    mobileInput.maxLength = mobile.maxLength ?? 15;
    mobileInput.placeholder = mobile.placeholder ?? "Enter mobile number";
    mobileInput.autocomplete = "tel-national";
    mobileInput.required = mobile.required !== false;
    mobileGroup.append(mobileLabel, mobileInput);
    phoneRow.append(mobileGroup);
    form.append(phoneRow);

    if (referral.enabled !== false) {
      this.this.addTextField(form, {
        id: "refCode", name: referral.name ?? "refCode",
        label: referral.label ?? "Referral Code (Optional)",
        placeholder: referral.placeholder ?? "Enter referral code",
        maxLength: referral.maxLength ?? 32, autocomplete: "off",
      }, { required: referral.required === true });
    }
  } else {
    const email = config.email ?? {};
    const password = config.password ?? {};
    const confirmation = config.passwordConfirmation ?? {};
    this.this.addTextField(form, {
      id: "forgotEmail", name: email.name ?? "email", label: email.label ?? "Email Address",
      placeholder: email.placeholder ?? "Enter your registered email",
      type: "email", autocomplete: "email",
    });
    this.this.addTextField(form, {
      id: "forgotPassword", name: password.name ?? "password",
      label: password.label ?? "New Password",
      placeholder: password.placeholder ?? "Enter new password",
      type: "password", autocomplete: "new-password", minLength: password.minLength ?? 8,
    }, { kind: "password" });
    this.this.addTextField(form, {
      id: "forgotPasswordConfirmation", name: confirmation.name ?? "password_confirmation",
      label: confirmation.label ?? "Re-Type Password",
      placeholder: confirmation.placeholder ?? "Re-enter new password",
      type: "password", autocomplete: "new-password", minLength: password.minLength ?? 8,
    }, { kind: "password" });
  }

  const submit = this.this.node("button", "btn uaui-auth-submit", config.submitLabel ?? (kind === "register" ? "Create Account" : "Update Password"));
  submit.type = "submit";
  submit.id = kind === "register" ? "btnRegister" : "btnForgotPassword";
  form.append(submit);

  const feedback = this.this.node("div", "alert uaui-auth-feedback");
  feedback.id = `${kind}Feedback`;
  feedback.hidden = true;
  feedback.setAttribute("role", "status");
  feedback.setAttribute("aria-live", "polite");
  form.append(feedback);
  card.append(form);

  const footer = this.this.node("footer", "uaui-auth-footer");
  const prompt = config.loginPrompt ?? (kind === "register" ? "Already have an account?" : "Remembered your password?");
  const link = this.this.node("a", "", config.loginLabel ?? "Back to Sign In");
  link.href = config.loginUrl ?? "/login";
  footer.append(this.this.node("span", "", prompt), link);
  card.append(footer);

  content.append(card);
  if (variant === "v4") {
    shell.append(content);
  } else {
    shell.append(brand, content);
  }
  page.append(shell);
  root.replaceChildren(page);
  document.title = config.title ?? (kind === "register" ? "Create Account" : "Reset Password");
  return page;
}

}

}
