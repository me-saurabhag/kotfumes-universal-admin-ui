/** Login UI is rendered by a class while preserving its approved markup and CSS hooks. */
export class LoginPage {
export class LoginPage {
  static spriteIcon(name, className = "uaui-icon", size = 18, spriteUrl = "/assets/svg/icons.svg") {
  const namespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(namespace, "svg");
  svg.setAttribute("class", className);
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(namespace, "use");
  use.setAttribute("href", `${spriteUrl}#${name}`);
  svg.append(use);
  return svg;
}

  static element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

static renderLoginPage(root, config) {
  const loginConfig = config?.auth?.login;
  if (!root || !loginConfig) throw new TypeError("A root element and auth.login configuration are required.");

  const variant = loginConfig.variant ?? "v1";
  const variantConfig = loginConfig.variants?.[variant] ?? {};
  const login = {
    ...loginConfig,
    ...(variantConfig.login ?? {}),
    branding: {
      ...(loginConfig.branding ?? {}),
      ...(variantConfig.branding ?? {}),
    },
    colors: {
      ...(loginConfig.colors ?? {}),
      ...(variantConfig.colors ?? {}),
    },
  };

  if (!["v1", "v2", "v3", "v4", "v5"].includes(variant)) {
    throw new Error(`Unknown login variant "${variant}". Choose v1, v2, v3, v4 or v5.`);
  }

  document.body.className = "rai-auth-body";
  const page = this.this.element("main", `rai-auth-login-v1 rai-auth-login--${variant}`);
  page.dataset.adminUiPage = "auth-login";
  page.dataset.adminUiVariant = variant;

  // Apply optional appearance values from app.config.js without changing variant CSS.
  const appearance = login.colors ?? {};
  if (appearance.buttonBackground) page.style.setProperty("--login-button-background", appearance.buttonBackground);
  if (appearance.buttonText) page.style.setProperty("--login-button-text", appearance.buttonText);
  if (appearance.text) page.style.setProperty("--login-text-color", appearance.text);
  if (appearance.buttonBackground) page.style.setProperty("--login-button-background", appearance.buttonBackground);
  if (appearance.buttonHoverBackground) page.style.setProperty("--login-button-hover-background", appearance.buttonHoverBackground);
  if (appearance.buttonText) page.style.setProperty("--login-button-text", appearance.buttonText);
  if (appearance.inputBackground) page.style.setProperty("--login-input-background", appearance.inputBackground);
  if (appearance.inputText) page.style.setProperty("--login-input-text", appearance.inputText);
  if (appearance.inputBorder) page.style.setProperty("--login-input-border", appearance.inputBorder);
  if (appearance.inputFocusBorder) page.style.setProperty("--login-input-focus-border", appearance.inputFocusBorder);
  if (appearance.labelText) page.style.setProperty("--login-label-text", appearance.labelText);
  if (appearance.linkText) page.style.setProperty("--login-link-text", appearance.linkText);
  if (appearance.rightPanelBackground) page.style.setProperty("--login-right-panel-background", appearance.rightPanelBackground);
  if (appearance.rightPanelText) page.style.setProperty("--login-right-panel-text", appearance.rightPanelText);
  if (appearance.rightPanelMutedText) page.style.setProperty("--login-right-panel-muted-text", appearance.rightPanelMutedText);

  const container = this.this.element("div", "container-fluid p-0 h-100");
  const row = this.this.element("div", "row g-0 auth-row");

  // Left branding panel — same structure and CSS hooks as the approved Blade view.
  const left = this.this.element("section", "col-lg-6 d-none d-lg-flex left-panel");
  left.setAttribute("aria-label", login.brandPanelLabel ?? "About");
  const leftContent = this.this.element("div", "left-panel-content");
  const brand = this.this.element("div", "brand");
  const darkLogo = login.branding?.logoOnDark;
  if (darkLogo) {
    const image = this.this.element("img", "brand-logo-full");
    image.src = darkLogo;
    image.alt = login.branding?.logoAlt ?? config.app?.name ?? "Brand";
    brand.append(image);
  } else {
    const brandText = this.this.element("span", "brand-text", config.app?.name ?? "Universal Admin UI");
    brand.append(brandText);
  }
  leftContent.append(brand);

  const headline = this.this.element("h1", "headline");
  headline.append(document.createTextNode(login.branding?.headline ?? "Manage Conversations."));
  headline.append(document.createElement("br"));
  const accent = this.this.element("span", "brand-accent", login.branding?.headlineAccent ?? "Delight Customers.");
  headline.append(accent);
  leftContent.append(headline);
  leftContent.append(this.this.element("p", "subtext", login.branding?.description ?? "The all-in-one workspace to connect, engage and grow your business."));

  const features = login.branding?.features ?? [];
  if (features.length) {
    const list = this.this.element("div", "feature-list");
    for (const feature of features) {
      const item = this.this.element("div", "feature-item d-flex");
      const icon = this.this.element("div", "feature-icon");
      icon.setAttribute("aria-hidden", "true");
      icon.append(this.this.spriteIcon(feature.icon ?? "stroke-chat", "uaui-feature-svg", 22, config.assets?.iconSprite));
      const copy = this.this.element("div");
      copy.append(this.this.element("h2", "feature-title mb-1", feature.title ?? ""));
      copy.append(this.this.element("p", "feature-desc mb-0", feature.description ?? ""));
      item.append(icon, copy);
      list.append(item);
    }
    leftContent.append(list);
  }

  if (variant === "v5" && login.branding?.testimonial) {
    const testimonial = this.this.element("blockquote", "v5-testimonial");
    testimonial.append(this.this.element("p", "v5-testimonial-copy", `“${login.branding.testimonial}”`));
    const author = this.this.element("div", "v5-testimonial-author");
    author.append(this.this.element("span", "v5-author-avatar", "ML"));
    const authorCopy = this.this.element("div", "v5-author-copy");
    authorCopy.append(this.this.element("strong", "", login.branding.testimonialAuthor ?? ""));
    authorCopy.append(this.this.element("small", "", login.branding.testimonialRole ?? ""));
    author.append(authorCopy);
    testimonial.append(author);
    leftContent.append(testimonial);
  }

  if (variant === "v5" && login.branding?.trustedText) {
    const trusted = this.this.element("div", "v5-trusted");
    const avatars = this.this.element("div", "v5-avatar-stack");
    for (const initials of (login.branding.trustedInitials ?? []).slice(0, 3)) {
      avatars.append(this.this.element("span", "v5-trusted-avatar", initials));
    }
    trusted.append(avatars, this.this.element("span", "v5-trusted-copy", login.branding.trustedText));
    leftContent.append(trusted);
  }

  const copyright = (login.branding?.copyright ?? "© :year All rights reserved.")
    .replace(":year", String(new Date().getFullYear()));
  leftContent.append(this.this.element("p", "copyright", copyright));
  left.append(leftContent);

  // Right panel and form card.
  const right = this.this.element("section", "col-lg-6 right-panel d-flex align-items-center justify-content-center");
  if (variant === "v4" && login.backgroundImage) {
    try {
      const imageUrl = new URL(login.backgroundImage, window.location.href);
      if (imageUrl.protocol === "https:" || imageUrl.origin === window.location.origin) {
        right.style.setProperty("--login-background-image", `url("${imageUrl.href.replaceAll('"', "%22")}")`);
      }
    } catch {
      // Ignore invalid background image values and keep the default V4 background.
    }
  }
  const card = this.this.element("div", "form-card");
  const welcome = this.this.element("div", "text-center mb-3");

  if (login.branding?.logoOnLight) {
    const frame = this.this.element("div", "login-logo-frame");
    const logo = this.this.element("img", "welcome-logo mb-2");
    logo.src = login.branding.logoOnLight;
    logo.alt = login.branding?.logoAlt ?? config.app?.name ?? "Brand";
    frame.append(logo);
    welcome.append(frame);
  } else if (config.app?.name) {
    welcome.append(this.this.element("div", "brand-text brand-text-dark mb-2", config.app.name));
  }
  welcome.append(this.this.element("h2", "welcome-title mb-1", login.welcomeTitle ?? "Welcome Back"));
  welcome.append(this.this.element("p", "welcome-sub mb-0", login.welcomeDescription ?? "Sign in to your account"));
  card.append(welcome);

  const form = this.this.element("form", "");
  form.id = "loginForm";
  form.dataset.loginForm = "";
  form.method = String(login.method ?? "POST").toUpperCase() === "GET" ? "GET" : "POST";
  if (login.action) form.action = login.action;

  const emailGroup = this.this.element("div", "mb-3");
  const emailLabel = this.this.element("label", "form-label field-label", login.email?.label ?? "Email Address");
  emailLabel.htmlFor = "emailAddress";
  const emailInputGroup = this.this.element("div", "input-group custom-input-group");
  const email = this.this.element("input", "form-control custom-input");
  email.type = "email";
  email.id = "emailAddress";
  email.name = login.email?.name ?? "emailAddress";
  email.placeholder = login.email?.placeholder ?? "Enter Registered Email";
  email.autocomplete = "username";
  email.required = true;
  email.autofocus = true;
  const emailIcon = this.this.element("span", "input-group-text custom-input-icon");
  emailIcon.setAttribute("aria-hidden", "true");
  emailIcon.append(this.this.spriteIcon("stroke-email", "uaui-input-svg", 18, config.assets?.iconSprite));
  emailInputGroup.append(email, emailIcon);
  emailGroup.append(emailLabel, emailInputGroup);

  const passwordGroup = this.this.element("div", "mb-2");
  const passwordLabel = this.this.element("label", "form-label field-label", login.password?.label ?? "Password");
  passwordLabel.htmlFor = "password";
  const passwordHeader = this.this.element("div", "v5-password-header");
  passwordHeader.append(passwordLabel);
  if (variant === "v5" && login.showForgotPassword !== false && login.forgotPasswordUrl) {
    const forgot = this.this.element("a", "forgot-link", login.forgotPasswordLabel ?? "Forgot Password?");
    forgot.href = login.forgotPasswordUrl;
    passwordHeader.append(forgot);
  }
  const passwordInputGroup = this.this.element("div", "input-group custom-input-group");
  const lockIcon = this.this.element("span", "input-group-text custom-input-icon border-end-0 order-first");
  lockIcon.setAttribute("aria-hidden", "true");
  lockIcon.append(this.this.spriteIcon("stroke-key", "uaui-input-svg", 16, config.assets?.iconSprite));
  const password = this.this.element("input", "form-control custom-input border-start-0 ps-0");
  password.type = "password";
  password.id = "password";
  password.name = login.password?.name ?? "password";
  password.placeholder = login.password?.placeholder ?? "Enter your password";
  password.autocomplete = "current-password";
  password.dataset.passwordInput = "";
  password.required = true;
  const toggle = this.this.element("button", "input-group-text custom-input-icon toggle-password");
  toggle.type = "button";
  toggle.dataset.passwordToggle = "";
  toggle.setAttribute("aria-label", "Show password");
  toggle.setAttribute("aria-pressed", "false");
  toggle.append(this.this.spriteIcon("eye", "uaui-input-svg", 18, config.assets?.iconSprite));
  toggle.addEventListener("click", () => {
    const visible = password.type === "password";
    password.type = visible ? "text" : "password";
    toggle.classList.toggle("active", visible);
    toggle.setAttribute("aria-label", visible ? "Hide password" : "Show password");
    toggle.setAttribute("aria-pressed", String(visible));
  });
  passwordInputGroup.append(lockIcon, password, toggle);
  passwordGroup.append(variant === "v5" ? passwordHeader : passwordLabel, passwordInputGroup);

  form.append(emailGroup, passwordGroup);

  if (variant === "v5" && login.keepSignedIn) {
    const keepRow = this.this.element("div", "v5-keep-signed-in");
    const keep = this.this.element("input", "form-check-input");
    keep.type = "checkbox";
    keep.id = "keepSignedIn";
    keep.name = "keepSignedIn";
    keep.checked = true;
    const keepLabel = this.this.element("label", "form-check-label", login.keepSignedInLabel ?? "Keep me signed in");
    keepLabel.htmlFor = "keepSignedIn";
    keepRow.append(keep, keepLabel);
    form.append(keepRow);
  }

  if (variant !== "v5" && login.showForgotPassword !== false && login.forgotPasswordUrl) {
    const forgotWrap = this.this.element("div", "text-end mb-4");
    const forgot = this.this.element("a", "forgot-link", login.forgotPasswordLabel ?? "Forgot Password?");
    forgot.href = login.forgotPasswordUrl;
    forgotWrap.append(forgot);
    form.append(forgotWrap);
  }

  const submit = this.this.element("button", "btn btn-signin w-100 mb-4", login.submitLabel ?? "Sign In");
  submit.type = "submit";
  submit.id = "btnLogin";
  form.append(submit);
  const feedback = this.this.element("div", "alert alert-danger mt-2");
  feedback.id = "loginFeedback";
  feedback.hidden = true;
  feedback.setAttribute("role", "alert");
  feedback.setAttribute("aria-live", "polite");
  form.append(feedback);
  card.append(form);

  const socialLogins = (login.socialLogins ?? []).filter((provider) => provider.enabled !== false);
  if (login.showSocialLogin && socialLogins.length) {
    const socialSection = this.this.element("div", "social-login-section");
    const divider = this.this.element("div", "divider mb-3");
    divider.append(this.this.element("span", "", login.dividerLabel ?? "or"));
    socialSection.append(divider);
    const socialList = this.this.element("div", "social-login-list");
    for (const provider of socialLogins) {
      const button = this.this.element("button", "btn btn-social-login w-100 d-flex align-items-center justify-content-center", provider.label ?? `Continue with ${provider.provider ?? "Social"}`);
      button.type = "button";
      if (provider.url) {
        button.addEventListener("click", () => { window.location.href = provider.url; });
      } else {
        button.disabled = true;
      }
      socialList.append(button);
    }
    socialSection.append(socialList);
    if (variant === "v5") {
      card.insertBefore(socialSection, form);
    } else {
      card.append(socialSection);
    }
  }

  if (login.showRegisterLink && login.registerUrl) {
    const signup = this.this.element("div", "signup-section text-center");
    const text = this.this.element("p", "signup-text mb-0", login.registerPrompt ?? "Don't have an account? ");
    const link = this.this.element("a", "signup-link", login.registerLabel ?? "Create Account");
    link.href = login.registerUrl;
    text.append(" ", link);
    signup.append(text);
    card.append(signup);
  }

  right.append(card);
  row.append(left, right);
  container.append(row);
  page.append(container);
  root.replaceChildren(page);
  document.title = login.title ?? config.app?.documentTitle ?? "Sign In";
  return page;
}


  constructor(root, config) {
    if (!root) throw new TypeError("A Login Page root element is required.");
    this.root = root;
    this.config = config;
    this.element = null;
  }

  render() {
    if (this.element) return this.element;
    this.element = LoginPage.renderLoginPage(this.root, this.config);
    return this.element;
  }

  getElement(id) {
    if (!this.element || typeof id !== "string" || !id) return null;
    return this.element.querySelector(`#${CSS.escape(id)}`);
  }

  destroy() {
    this.element?.remove();
    this.element = null;
    this.root = null;
    this.config = null;
  }

  constructor(root, config) {
    if (!root) throw new TypeError("A Login Page root element is required.");
    if (!config?.auth?.login) throw new TypeError("A Login Page configuration is required.");
    this.root = root;
    this.config = config;
    this.element = null;
  }

  render() {
    if (this.element?.isConnected) return this.element;
    this.element = LoginPage.renderPage(this.root, this.config);
    return this.element;
  }

  destroy() {
    this.element?.remove();
    this.element = null;
    this.root = null;
    this.config = null;
  }
}
