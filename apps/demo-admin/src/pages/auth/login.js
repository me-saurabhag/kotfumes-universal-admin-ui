function spriteIcon(name, className = "uaui-icon", size = 18, spriteUrl = "/assets/svg/icons.svg") {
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

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function appendSvg(target, markup) {
  const template = document.createElement("template");
  template.innerHTML = markup;
  target.append(template.content.cloneNode(true));
}

/** Render the approved Laravel Login V1 layout using framework-independent DOM APIs. */
export function renderLoginPage(root, config) {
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
  const page = element("main", `rai-auth-login-v1 rai-auth-login--${variant}`);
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

  const container = element("div", "container-fluid p-0 h-100");
  const row = element("div", "row g-0 auth-row");

  // Left branding panel — same structure and CSS hooks as the approved Blade view.
  const left = element("section", "col-lg-6 d-none d-lg-flex left-panel");
  left.setAttribute("aria-label", login.brandPanelLabel ?? "About");
  const leftContent = element("div", "left-panel-content");
  const brand = element("div", "brand");
  const darkLogo = login.branding?.logoOnDark;
  if (darkLogo) {
    const image = element("img", "brand-logo-full");
    image.src = darkLogo;
    image.alt = login.branding?.logoAlt ?? config.app?.name ?? "Brand";
    brand.append(image);
  } else {
    const brandText = element("span", "brand-text", config.app?.name ?? "Universal Admin UI");
    brand.append(brandText);
  }
  leftContent.append(brand);

  const headline = element("h1", "headline");
  headline.append(document.createTextNode(login.branding?.headline ?? "Manage Conversations."));
  headline.append(document.createElement("br"));
  const accent = element("span", "brand-accent", login.branding?.headlineAccent ?? "Delight Customers.");
  headline.append(accent);
  leftContent.append(headline);
  leftContent.append(element("p", "subtext", login.branding?.description ?? "The all-in-one workspace to connect, engage and grow your business."));

  const features = login.branding?.features ?? [];
  if (features.length) {
    const list = element("div", "feature-list");
    for (const feature of features) {
      const item = element("div", "feature-item d-flex");
      const icon = element("div", "feature-icon");
      icon.setAttribute("aria-hidden", "true");
      icon.append(spriteIcon(feature.icon ?? "stroke-chat", "uaui-feature-svg", 22, config.assets?.iconSprite));
      const copy = element("div");
      copy.append(element("h2", "feature-title mb-1", feature.title ?? ""));
      copy.append(element("p", "feature-desc mb-0", feature.description ?? ""));
      item.append(icon, copy);
      list.append(item);
    }
    leftContent.append(list);
  }

  if (variant === "v5" && login.branding?.testimonial) {
    const testimonial = element("blockquote", "v5-testimonial");
    testimonial.append(element("p", "v5-testimonial-copy", `“${login.branding.testimonial}”`));
    const author = element("div", "v5-testimonial-author");
    author.append(element("span", "v5-author-avatar", "ML"));
    const authorCopy = element("div", "v5-author-copy");
    authorCopy.append(element("strong", "", login.branding.testimonialAuthor ?? ""));
    authorCopy.append(element("small", "", login.branding.testimonialRole ?? ""));
    author.append(authorCopy);
    testimonial.append(author);
    leftContent.append(testimonial);
  }

  if (variant === "v5" && login.branding?.trustedText) {
    const trusted = element("div", "v5-trusted");
    const avatars = element("div", "v5-avatar-stack");
    for (const initials of (login.branding.trustedInitials ?? []).slice(0, 3)) {
      avatars.append(element("span", "v5-trusted-avatar", initials));
    }
    trusted.append(avatars, element("span", "v5-trusted-copy", login.branding.trustedText));
    leftContent.append(trusted);
  }

  const copyright = (login.branding?.copyright ?? "© :year All rights reserved.")
    .replace(":year", String(new Date().getFullYear()));
  leftContent.append(element("p", "copyright", copyright));
  left.append(leftContent);

  // Right panel and form card.
  const right = element("section", "col-lg-6 right-panel d-flex align-items-center justify-content-center");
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
  const card = element("div", "form-card");
  const welcome = element("div", "text-center mb-3");

  if (login.branding?.logoOnLight) {
    const frame = element("div", "login-logo-frame");
    const logo = element("img", "welcome-logo mb-2");
    logo.src = login.branding.logoOnLight;
    logo.alt = login.branding?.logoAlt ?? config.app?.name ?? "Brand";
    frame.append(logo);
    welcome.append(frame);
  } else if (config.app?.name) {
    welcome.append(element("div", "brand-text brand-text-dark mb-2", config.app.name));
  }
  welcome.append(element("h2", "welcome-title mb-1", login.welcomeTitle ?? "Welcome Back"));
  welcome.append(element("p", "welcome-sub mb-0", login.welcomeDescription ?? "Sign in to your account"));
  card.append(welcome);

  const form = element("form", "");
  form.id = "loginForm";
  form.dataset.loginForm = "";
  form.method = String(login.method ?? "POST").toUpperCase() === "GET" ? "GET" : "POST";
  if (login.action) form.action = login.action;

  const emailGroup = element("div", "mb-3");
  const emailLabel = element("label", "form-label field-label", login.email?.label ?? "Email Address");
  emailLabel.htmlFor = "emailAddress";
  const emailInputGroup = element("div", "input-group custom-input-group");
  const email = element("input", "form-control custom-input");
  email.type = "email";
  email.id = "emailAddress";
  email.name = login.email?.name ?? "emailAddress";
  email.placeholder = login.email?.placeholder ?? "Enter Registered Email";
  email.autocomplete = "username";
  email.required = true;
  email.autofocus = true;
  const emailIcon = element("span", "input-group-text custom-input-icon");
  emailIcon.setAttribute("aria-hidden", "true");
  emailIcon.append(spriteIcon("stroke-email", "uaui-input-svg", 18, config.assets?.iconSprite));
  emailInputGroup.append(email, emailIcon);
  emailGroup.append(emailLabel, emailInputGroup);

  const passwordGroup = element("div", "mb-2");
  const passwordLabel = element("label", "form-label field-label", login.password?.label ?? "Password");
  passwordLabel.htmlFor = "password";
  const passwordHeader = element("div", "v5-password-header");
  passwordHeader.append(passwordLabel);
  if (variant === "v5" && login.showForgotPassword !== false && login.forgotPasswordUrl) {
    const forgot = element("a", "forgot-link", login.forgotPasswordLabel ?? "Forgot Password?");
    forgot.href = login.forgotPasswordUrl;
    passwordHeader.append(forgot);
  }
  const passwordInputGroup = element("div", "input-group custom-input-group");
  const lockIcon = element("span", "input-group-text custom-input-icon border-end-0 order-first");
  lockIcon.setAttribute("aria-hidden", "true");
  lockIcon.append(spriteIcon("stroke-key", "uaui-input-svg", 16, config.assets?.iconSprite));
  const password = element("input", "form-control custom-input border-start-0 ps-0");
  password.type = "password";
  password.id = "password";
  password.name = login.password?.name ?? "password";
  password.placeholder = login.password?.placeholder ?? "Enter your password";
  password.autocomplete = "current-password";
  password.dataset.passwordInput = "";
  password.required = true;
  const toggle = element("button", "input-group-text custom-input-icon toggle-password");
  toggle.type = "button";
  toggle.dataset.passwordToggle = "";
  toggle.setAttribute("aria-label", "Show password");
  toggle.setAttribute("aria-pressed", "false");
  toggle.append(spriteIcon("eye", "uaui-input-svg", 18, config.assets?.iconSprite));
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
    const keepRow = element("div", "v5-keep-signed-in");
    const keep = element("input", "form-check-input");
    keep.type = "checkbox";
    keep.id = "keepSignedIn";
    keep.name = "keepSignedIn";
    keep.checked = true;
    const keepLabel = element("label", "form-check-label", login.keepSignedInLabel ?? "Keep me signed in");
    keepLabel.htmlFor = "keepSignedIn";
    keepRow.append(keep, keepLabel);
    form.append(keepRow);
  }

  if (variant !== "v5" && login.showForgotPassword !== false && login.forgotPasswordUrl) {
    const forgotWrap = element("div", "text-end mb-4");
    const forgot = element("a", "forgot-link", login.forgotPasswordLabel ?? "Forgot Password?");
    forgot.href = login.forgotPasswordUrl;
    forgotWrap.append(forgot);
    form.append(forgotWrap);
  }

  const submit = element("button", "btn btn-signin w-100 mb-4", login.submitLabel ?? "Sign In");
  submit.type = "submit";
  submit.id = "btnLogin";
  form.append(submit);
  const feedback = element("div", "alert alert-danger mt-2");
  feedback.id = "loginFeedback";
  feedback.hidden = true;
  feedback.setAttribute("role", "alert");
  feedback.setAttribute("aria-live", "polite");
  form.append(feedback);
  card.append(form);

  const socialLogins = (login.socialLogins ?? []).filter((provider) => provider.enabled !== false);
  if (login.showSocialLogin && socialLogins.length) {
    const socialSection = element("div", "social-login-section");
    const divider = element("div", "divider mb-3");
    divider.append(element("span", "", login.dividerLabel ?? "or"));
    socialSection.append(divider);
    const socialList = element("div", "social-login-list");
    for (const provider of socialLogins) {
      const button = element("button", "btn btn-social-login w-100 d-flex align-items-center justify-content-center", provider.label ?? `Continue with ${provider.provider ?? "Social"}`);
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
    const signup = element("div", "signup-section text-center");
    const text = element("p", "signup-text mb-0", login.registerPrompt ?? "Don't have an account? ");
    const link = element("a", "signup-link", login.registerLabel ?? "Create Account");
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


/** Class wrapper for the existing Login UI renderer. */
export class LoginPage {
  constructor(root, config) {
    if (!root) throw new TypeError("A Login Page root element is required.");
    this.root = root;
    this.config = config;
    this.element = null;
  }

  render() {
    this.element = renderLoginPage(this.root, this.config);
    return this.element;
  }
}
