import { PinInput, DatePicker, StatusDialog, OtpManager } from "@universal-admin-ui/core";

export class ComponentsPlaygroundPage {
static el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

static componentCards = [];
static activeInstances = [];
static previousBodyClass = null;
static previousTitle = null;

static renderPinInputCard(owner) {
  const card = this.el("section", "playground-card playground-card--live");
  card.id = "pin-input";
  const header = this.el("div", "playground-card__header");
  const identity = this.el("div", "playground-card__identity");
  identity.append(this.el("span", "playground-card__number", "01"));
  const heading = this.el("div");
  heading.append(
    this.el("h2", "playground-card__title", "PinInput"),
    this.el("p", "playground-card__description", "PIN digit entry with auto-focus, paste, masking और keyboard navigation.")
  );
  identity.append(heading);
  header.append(identity, this.el("span", "playground-status playground-status--live", "Live component"));
  card.append(header);

  const demo = this.el("div", "playground-live-demo");
  const label = this.el("label", "form-label fw-semibold", "Transaction PIN");
  label.htmlFor = "demo-pin-1";
  demo.append(label, this.el("p", "text-secondary small mb-3", "6 अंकों का PIN टाइप करें या पूरा PIN paste करें।"));

  const pinRoot = this.el("div", "rai-pin-input");
  pinRoot.dataset.pinMasked = "true";
  const fields = this.el("div", "rai-pin-input__fields");
  fields.setAttribute("role", "group");
  fields.setAttribute("aria-label", "Transaction PIN");
  for (let i = 0; i < 6; i += 1) {
    const input = this.el("input", "pin-box rai-pin-input__box");
    input.id = `demo-pin-${i + 1}`;
    input.type = "password";
    input.inputMode = "numeric";
    input.pattern = "[0-9]*";
    input.autocomplete = "off";
    input.maxLength = 1;
    input.setAttribute("aria-label", `PIN digit ${i + 1} of 6`);
    fields.append(input);
  }
  const hidden = this.el("input");
  hidden.type = "hidden";
  hidden.dataset.pinValue = "";
  pinRoot.append(fields, hidden);
  demo.append(pinRoot);

  const actions = this.el("div", "d-flex flex-wrap gap-2 mt-3");
  const clear = this.el("button", "btn btn-sm btn-outline-secondary", "Clear PIN");
  clear.type = "button";
  const toggle = this.el("button", "btn btn-sm btn-outline-secondary", "Show digits");
  toggle.type = "button";
  actions.append(clear, toggle);
  demo.append(actions);

  const output = this.el("div", "playground-output mt-3");
  output.setAttribute("aria-live", "polite");
  output.textContent = "PIN status: खाली";
  demo.append(output);
  card.append(demo);

  const note = this.el("p", "playground-card__note", "Demo केवल local input को test करता है। PIN कहीं submit या store नहीं होता।");
  card.append(note);

  const instance = owner.own(new PinInput(pinRoot, { masked: true }));
  clear.addEventListener("click", () => {
    instance.clear();
    output.textContent = "PIN status: खाली";
  });
  toggle.addEventListener("click", () => {
    const show = pinRoot.querySelector(".pin-box").type === "password";
    pinRoot.querySelectorAll(".pin-box").forEach((input) => { input.type = show ? "text" : "password"; });
    toggle.textContent = show ? "Hide digits" : "Show digits";
  });
  pinRoot.addEventListener("rai:pin-input", (event) => {
    const { value, complete } = event.detail;
    output.textContent = complete
      ? "PIN status: पूरा (6/6 digits entered)"
      : `PIN status: ${value.length}/6 digits entered`;
  });
  return card;
}

static renderDatePickerCard(owner) {
  const card = this.el("section", "playground-card playground-card--live");
  card.id = "date-picker";
  const header = this.el("div", "playground-card__header");
  const identity = this.el("div", "playground-card__identity");
  identity.append(this.el("span", "playground-card__number", "02"));
  const heading = this.el("div");
  heading.append(
    this.el("h2", "playground-card__title", "DatePicker"),
    this.el("p", "playground-card__description", "Calendar popup with min/max limits, disabled dates और format support.")
  );
  identity.append(heading);
  header.append(identity, this.el("span", "playground-status playground-status--live", "Live component"));
  card.append(header);

  const demo = this.el("div", "playground-live-demo");
  const picker = this.el("div", "rai-date-picker");
  picker.dataset.min = "2026-12-01";
  picker.dataset.max = "2027-12-31";
  picker.dataset.disabledDates = '["2026-12-25"]';
  picker.dataset.displayFormat = "d/m/Y";

  const label = this.el("label", "form-label fw-semibold", "Select a date");
  label.htmlFor = "demo-date-input";
  const wrap = this.el("div", "rai-date-picker__control-wrap");
  const input = this.el("input", "form-control rai-date-picker__input");
  input.id = "demo-date-input";
  input.type = "text";
  input.readOnly = true;
  input.placeholder = "DD/MM/YYYY";
  input.autocomplete = "off";
  input.dataset.raiDatePickerInput = "";
  input.setAttribute("aria-haspopup", "dialog");
  input.setAttribute("aria-expanded", "false");

  const toggle = this.el("button", "rai-date-picker__toggle");
  toggle.type = "button";
  toggle.dataset.raiDatePickerToggle = "";
  toggle.setAttribute("aria-label", "Open calendar");
  toggle.textContent = "▦";
  wrap.append(input, toggle);

  const calendar = this.el("div", "rai-date-picker__calendar");
  calendar.dataset.raiDatePickerCalendar = "";
  calendar.hidden = true;
  calendar.setAttribute("role", "dialog");
  calendar.setAttribute("aria-label", "Choose date");

  const calHeader = this.el("div", "rai-date-picker__header");
  const previous = this.el("button", "rai-date-picker__nav", "‹");
  previous.type = "button";
  previous.dataset.raiDatePickerPrev = "";
  previous.setAttribute("aria-label", "Previous month");
  const selectors = this.el("div", "rai-date-picker__selectors");
  const month = this.el("select", "form-select form-select-sm");
  month.dataset.raiDatePickerMonth = "";
  month.setAttribute("aria-label", "Month");
  const year = this.el("select", "form-select form-select-sm");
  year.dataset.raiDatePickerYear = "";
  year.setAttribute("aria-label", "Year");
  selectors.append(month, year);
  const next = this.el("button", "rai-date-picker__nav", "›");
  next.type = "button";
  next.dataset.raiDatePickerNext = "";
  next.setAttribute("aria-label", "Next month");
  calHeader.append(previous, selectors, next);

  const weekdays = this.el("div", "rai-date-picker__weekdays");
  weekdays.setAttribute("aria-hidden", "true");
  for (const day of ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]) weekdays.append(this.el("span", "", day));
  const days = this.el("div", "rai-date-picker__days");
  days.dataset.raiDatePickerDays = "";

  const footer = this.el("div", "rai-date-picker__footer");
  const clear = this.el("button", "", "Clear");
  clear.type = "button";
  clear.dataset.raiDatePickerClear = "";
  const today = this.el("button", "", "Today");
  today.type = "button";
  today.dataset.raiDatePickerToday = "";
  footer.append(clear, today);

  calendar.append(calHeader, weekdays, days, footer);
  wrap.append(calendar);
  picker.append(label, wrap);
  demo.append(picker);

  const output = this.el("div", "playground-output mt-3");
  output.setAttribute("aria-live", "polite");
  output.textContent = "Selected date: कोई तारीख नहीं";
  demo.append(output);
  card.append(demo);

  card.append(this.el("p", "playground-card__note", "Demo limits: 01/12/2026 से 31/12/2027। 25/12/2026 को disabled रखा गया है। Date local browser पर ही रहती है।"));

  const instance = owner.own(new DatePicker(picker));
  input.addEventListener("change", () => {
    output.textContent = instance.getValue()
      ? `Selected date: ${input.value} (ISO: ${instance.getValue()})`
      : "Selected date: कोई तारीख नहीं";
  });
  return card;
}

static renderStatusDialogCard() {
  const card = this.el("section", "playground-card playground-card--live");
  card.id = "status-dialog";
  const header = this.el("div", "playground-card__header");
  const identity = this.el("div", "playground-card__identity");
  identity.append(this.el("span", "playground-card__number", "03"));
  const heading = this.el("div");
  heading.append(
    this.el("h2", "playground-card__title", "StatusDialog"),
    this.el("p", "playground-card__description", "Bootstrap modal based status feedback: Success, Failed, Pending, Warning और Location.")
  );
  identity.append(heading);
  header.append(identity, this.el("span", "playground-status playground-status--live", "Live component"));
  card.append(header);

  const demo = this.el("div", "playground-live-demo");
  demo.append(this.el("p", "text-secondary small mb-3", "किसी भी button पर क्लिक करके अलग-अलग dialog states देखें।"));
  const buttons = this.el("div", "d-flex flex-wrap gap-2");
  const output = this.el("div", "playground-output mt-3");
  output.setAttribute("aria-live", "polite");
  output.textContent = "Callback output यहाँ दिखाई देगा।";

  const cases = [
    ["Success", "btn btn-sm btn-success", () => StatusDialog.success({
      title: "Payment Successful",
      message: "आपका payment सफलतापूर्वक पूरा हो गया है। Transaction reference: TXN-2026-001.",
      onOk: () => { output.textContent = "Success: OK callback चला।"; },
    })],
    ["Failed", "btn btn-sm btn-danger", () => StatusDialog.failed({
      title: "Payment Failed",
      message: "Payment पूरा नहीं हो पाया। कृपया दोबारा कोशिश करें।",
      onOk: () => { output.textContent = "Failed: OK callback चला।"; },
    })],
    ["Pending", "btn btn-sm btn-warning", () => StatusDialog.pending({
      title: "Request Pending",
      message: "आपकी request process हो रही है। कुछ समय बाद status check करें।",
      onOk: () => { output.textContent = "Pending: OK callback चला।"; },
    })],
    ["Warning", "btn btn-sm btn-outline-warning", () => StatusDialog.warning({
      title: "Duplicate Session",
      message: "एक active session पहले से मौजूद है। क्या आप पुराना session बंद करना चाहते हैं?",
      yesText: "Yes, close it",
      cancelText: "Keep session",
      onYes: () => { output.textContent = "Warning: Yes callback चला।"; },
      onCancel: () => { output.textContent = "Warning: Cancel callback चला।"; },
    })],
    ["Location", "btn btn-sm btn-info", () => StatusDialog.location({
      title: "Location Permission",
      message: "इस demo में location access नहीं माँगा जाएगा। यह केवल dialog presentation दिखाता है।",
      onOk: () => { output.textContent = "Location: OK callback चला।"; },
    })],
    ["Auto close (2s)", "btn btn-sm btn-outline-secondary", () => StatusDialog.success({
      title: "Auto close demo",
      message: "यह dialog दो सेकंड बाद अपने आप बंद हो जाएगा।",
      autoClose: 2000,
    })],
  ];
  for (const [label, className, action] of cases) {
    const button = this.el("button", className, label);
    button.type = "button";
    button.addEventListener("click", action);
    buttons.append(button);
  }
  demo.append(buttons, output);
  card.append(demo, this.el("p", "playground-card__note", "सभी dialogs local demo हैं। Warning में Yes/Cancel callbacks जाँचे जा सकते हैं; कोई backend action नहीं होता।"));
  return card;
}

static createStatusDialogMarkup() {
  const modal = this.el("div", "modal fade rai-status-dialog");
  modal.id = "admin-ui-status-dialog";
  modal.tabIndex = -1;
  modal.setAttribute("aria-hidden", "true");
  modal.setAttribute("aria-labelledby", "admin-ui-status-title");
  modal.setAttribute("aria-describedby", "admin-ui-status-message");

  const dialog = this.el("div", "modal-dialog modal-dialog-centered rai-status-dialog-dialog");
  const content = this.el("div", "modal-content rai-status-dialog-content rai-status-dialog-success");
  content.dataset.statusContent = "";

  const body = this.el("div", "modal-body rai-status-dialog-body");
  const badge = this.el("div", "rai-status-dialog-icon-badge");
  badge.dataset.statusIcon = "";
  badge.setAttribute("aria-hidden", "true");
  const animation = this.el("img", "rai-status-dialog-animation");
  animation.dataset.statusGif = "";
  animation.dataset.gifSuccess = "/assets/status-dialog/success.gif";
  animation.dataset.gifFailed = "/assets/status-dialog/failed.gif";
  animation.dataset.gifPending = "/assets/status-dialog/pending.gif";
  animation.dataset.gifWarning = "/assets/status-dialog/error_yellow.gif";
  animation.dataset.gifLocation = "/assets/status-dialog/location_map.gif";
  animation.src = animation.dataset.gifSuccess;
  animation.alt = "success status";
  badge.append(animation);

  const title = this.el("h3", "rai-status-dialog-title");
  title.id = "admin-ui-status-title";
  title.dataset.statusTitle = "";
  const message = this.el("p", "rai-status-dialog-message");
  message.id = "admin-ui-status-message";
  message.dataset.statusMessage = "";

  const actions = this.el("div", "rai-status-dialog-actions");
  const primary = this.el("button", "btn rai-status-dialog-primary-button", "OK");
  primary.type = "button";
  primary.dataset.statusPrimary = "";
  const secondary = this.el("button", "btn rai-status-dialog-secondary-button", "Cancel");
  secondary.type = "button";
  secondary.dataset.statusSecondary = "";
  secondary.hidden = true;
  actions.append(primary, secondary);

  body.append(badge, title, message, actions);
  content.append(body);
  dialog.append(content);
  modal.append(dialog);
  return modal;
}

static createOtpDialogMarkup() {
  const modal = this.el("div", "modal fade rai-otp-modal");
  modal.id = "admin-ui-otp-modal";
  modal.tabIndex = -1;
  modal.setAttribute("aria-labelledby", "adminUiOtpTitle");
  modal.setAttribute("aria-hidden", "true");
  modal.dataset.defaultTimer = "10";
  modal.dataset.defaultTopImage = "https://bot.kotfumes.com/assets/app/images/otp_top_graphic.webp";

  const dialog = this.el("div", "modal-dialog modal-dialog-centered otp-modal-dialog");
  const content = this.el("div", "modal-content otp-modal");
  const close = this.el("button", "otp-close-btn", "×");
  close.type = "button";
  close.dataset.otpClose = "";
  close.setAttribute("aria-label", "Close verification dialog");
  close.hidden = true;

  const banner = this.el("div", "otp-banner");
  banner.dataset.otpBanner = "";
  const image = this.el("img", "otp-graphic");
  image.dataset.otpTopImage = "";
  image.alt = "OTP verification";
  banner.append(image);

  const body = this.el("div", "modal-body");
  const header = this.el("div", "text-center otp-header");
  const title = this.el("h4", "otp-title", "Verify OTP");
  title.id = "adminUiOtpTitle";
  const subtitle = this.el("p", "otp-subtext mb-0", "We have sent a 6-digit verification code to");
  subtitle.dataset.otpSubtitle = "";
  const mobileRow = this.el("div", "otp-mobile-row");
  const mobile = this.el("strong", "otp-mobile", "+91 98765 43210");
  mobile.dataset.otpMobile = "";
  const edit = this.el("button", "otp-edit-btn", "Edit");
  edit.type = "button";
  edit.dataset.otpEdit = "";
  edit.hidden = true;
  mobileRow.append(mobile, edit);
  header.append(title, subtitle, mobileRow);

  const inputs = this.el("div", "otp-inputs");
  inputs.dataset.otpInputs = "";
  inputs.setAttribute("role", "group");
  inputs.setAttribute("aria-label", "OTP verification code");
  for (let i = 0; i < 6; i += 1) {
    const input = this.el("input", "otp-input");
    input.type = "text";
    input.maxLength = 1;
    input.inputMode = "numeric";
    input.autocomplete = i === 0 ? "one-time-code" : "off";
    input.pattern = "[0-9]*";
    input.placeholder = "•";
    input.setAttribute("aria-label", `OTP digit ${i + 1}`);
    input.dataset.otpDigit = "";
    inputs.append(input);
  }

  const verify = this.el("button", "otp-verify-btn");
  verify.type = "button";
  verify.dataset.otpVerify = "";
  verify.disabled = true;
  const verifyLabel = this.el("span", "", "Verify OTP");
  verifyLabel.dataset.otpVerifyLabel = "";
  verify.append(verifyLabel, this.el("span", "", "→"));

  const divider = this.el("div", "otp-divider");
  const prompt = this.el("span", "", "Didn't receive the code?");
  prompt.dataset.otpResendPrompt = "";
  divider.append(prompt);

  const resendWrap = this.el("div", "otp-resend-wrapper text-center");
  const resend = this.el("button", "otp-resend-btn", "Resend OTP ");
  resend.type = "button";
  resend.dataset.otpResend = "";
  resend.disabled = true;
  const countdown = this.el("span", "", "(00:10)");
  countdown.dataset.otpCountdown = "";
  resend.append(countdown);
  resendWrap.append(resend);

  body.append(header, inputs, verify, divider, resendWrap);
  content.append(close, banner, body);
  dialog.append(content);
  modal.append(dialog);
  return modal;
}

static renderOtpManagerCard(owner) {
  const card = this.el("section", "playground-card playground-card--live");
  card.id = "otp-manager";
  const header = this.el("div", "playground-card__header");
  const identity = this.el("div", "playground-card__identity");
  identity.append(this.el("span", "playground-card__number", "04"));
  const heading = this.el("div");
  heading.append(
    this.el("h2", "playground-card__title", "OtpManager"),
    this.el("p", "playground-card__description", "OTP entry, paste, verification/resend callbacks और countdown वाला Bootstrap dialog.")
  );
  identity.append(heading);
  header.append(identity, this.el("span", "playground-status playground-status--live", "Live component"));
  card.append(header);

  const demo = this.el("div", "playground-live-demo");
  demo.append(this.el("p", "text-secondary small mb-3", "यह simulated demo है। कोई SMS नहीं भेजा जाएगा और server पर OTP verify नहीं होगा।"));
  const actions = this.el("div", "d-flex flex-wrap gap-2");
  const open = this.el("button", "btn btn-sm btn-success", "Open OTP Dialog");
  open.type = "button";
  const output = this.el("div", "playground-output mt-3");
  output.setAttribute("aria-live", "polite");
  output.textContent = "Demo तैयार है। OTP dialog खोलें।";
  actions.append(open);
  demo.append(actions, output);
  card.append(demo, this.el("p", "playground-card__note", "Test: कोई भी 6 digits डालकर Verify करें। Resend timer केवल 10 seconds का है। Edit Mobile और Close callbacks भी उपलब्ध हैं।"));

  // The modal markup is appended to the document after this card is rendered.
  // Create OtpManager lazily on the first click, when its modal element exists.
  let manager = null;
  open.addEventListener("click", () => {
    manager ??= owner.own(new OtpManager({ modalId: "admin-ui-otp-modal", otpLength: 6, timer: 10 }));
    manager.open({
      mobile: "+91 98765 43210",
      timer: 10,
      isCancellable: true,
      onVerify: async (otp) => {
        output.textContent = `Demo verify callback चला। Entered OTP: ${otp}`;
        await new Promise((resolve) => window.setTimeout(resolve, 650));
        output.textContent = "Demo verification successful (simulated).";
        manager.close();
      },
      onResend: async () => {
        await new Promise((resolve) => window.setTimeout(resolve, 350));
        output.textContent = "Demo resend callback चला। कोई SMS नहीं भेजा गया।";
      },
      onEditMobile: () => { output.textContent = "Edit mobile callback चला। यहाँ Host app अपना mobile edit flow खोलेगा।"; },
      onClose: () => { output.textContent = "OTP dialog बंद हो गया।"; },
      onError: (message, title) => { output.textContent = `${title}: ${message}`; },
    });
  });
  return card;
}

static renderPendingCard(component) {
  const card = this.el("section", "playground-card");
  card.id = component.id;
  const header = this.el("div", "playground-card__header");
  const identity = this.el("div", "playground-card__identity");
  identity.append(this.el("span", "playground-card__number", component.number));
  const heading = this.el("div");
  heading.append(
    this.el("h2", "playground-card__title", component.title),
    this.el("p", "playground-card__description", component.description)
  );
  identity.append(heading);
  header.append(identity, this.el("span", "playground-status", "Coming next"));
  card.append(header);

  const checklist = this.el("div", "playground-checks mt-4");
  checklist.append(this.el("h3", "", "Planned test cases"));
  const list = this.el("ul", "");
  for (const item of component.checks) list.append(this.el("li", "", item));
  checklist.append(list);
  card.append(checklist);
  return card;
}

/** Render the shared Core component test bench inside the Demo Admin app. */
static renderPage(root, owner) {
  if (!root) throw new TypeError("A root element is required.");

  this.previousBodyClass ??= document.body.className;
  this.previousTitle ??= document.title;
  document.body.className = "playground-body";
  const page = this.el("main", "components-playground");
  const topbar = this.el("nav", "playground-topbar");
  const brand = this.el("a", "playground-brand", "Universal Admin UI");
  brand.href = "/";
  const back = this.el("a", "playground-back", "← Login preview");
  back.href = "/";
  topbar.append(brand, back);

  const intro = this.el("header", "playground-intro");
  intro.append(
    this.el("span", "playground-eyebrow", "DEMO ADMIN · CORE COMPONENTS"),
    this.el("h1", "", "Component Playground"),
    this.el("p", "", "यहाँ Core के reusable components को live interact करके test किया जा सकता है। सभी demo interactions local sample data पर चलते हैं।")
  );

  const summary = this.el("div", "playground-summary");
  for (const [value, labelText] of [["04", "Components"], ["04", "Live demos"], ["Demo", "No backend required"]]) {
    const item = this.el("div", "playground-summary__item");
    item.append(this.el("strong", "", value), this.el("span", "", labelText));
    summary.append(item);
  }

  const grid = this.el("div", "playground-grid");
  grid.append(this.renderPinInputCard(owner), this.renderDatePickerCard(owner), this.renderStatusDialogCard(), this.renderOtpManagerCard(owner));
  for (const component of this.componentCards) grid.append(this.renderPendingCard(component));

  const footer = this.el("footer", "playground-footer");
  footer.textContent = "कोई real OTP, PIN verification या backend request नहीं भेजी जाती।";

  page.append(topbar, intro, summary, grid, footer, this.createStatusDialogMarkup(), this.createOtpDialogMarkup());
  root.replaceChildren(page);
  document.title = "Component Playground — Universal Admin UI";
  return page;
  }

  static destroyWidgets() {
    for (const instance of this.activeInstances) {
      try { instance.destroy?.(); } catch (error) { console.error("[Components Playground cleanup]", error); }
    }
    this.activeInstances = [];
    StatusDialog.dismiss();
    if (this.previousBodyClass !== null) document.body.className = this.previousBodyClass;
    if (this.previousTitle !== null) document.title = this.previousTitle;
    this.previousBodyClass = null;
    this.previousTitle = null;
  }

  constructor(context) {
    this.context = context;
    this.root = null;
    this.element = null;
    this.instances = [];
  }

  own(instance) {
    this.instances.push(instance);
    return instance;
  }

  render() {
    if (this.element) return this.element;
    const detachedRoot = document.createElement("div");
    ComponentsPlaygroundPage.renderPage(detachedRoot, this);
    this.element = detachedRoot.firstElementChild;
    if (!this.element) throw new Error("Components Playground did not return a Page Element.");
    this.root = detachedRoot;
    return this.element;
  }

  getElement(id) {
    if (!this.element || typeof id !== "string" || !id) return null;
    return Array.from(this.element.querySelectorAll("[id]")).find((element) => element.id === id) ?? null;
  }

  destroy() {
    for (const instance of this.instances) instance.destroy?.();
    this.instances = [];
    StatusDialog.destroy();
    this.element?.remove();
    this.element = null;
    this.root = null;
    this.context = null;
  }
}
