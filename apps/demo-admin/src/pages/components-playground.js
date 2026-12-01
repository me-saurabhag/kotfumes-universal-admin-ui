import { PinInput, DatePicker, StatusDialog, OtpManager } from "@universal-admin-ui/core";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const componentCards = [];

function renderPinInputCard() {
  const card = el("section", "playground-card playground-card--live");
  card.id = "pin-input";
  const header = el("div", "playground-card__header");
  const identity = el("div", "playground-card__identity");
  identity.append(el("span", "playground-card__number", "01"));
  const heading = el("div");
  heading.append(
    el("h2", "playground-card__title", "PinInput"),
    el("p", "playground-card__description", "PIN digit entry with auto-focus, paste, masking और keyboard navigation.")
  );
  identity.append(heading);
  header.append(identity, el("span", "playground-status playground-status--live", "Live component"));
  card.append(header);

  const demo = el("div", "playground-live-demo");
  const label = el("label", "form-label fw-semibold", "Transaction PIN");
  label.htmlFor = "demo-pin-1";
  demo.append(label, el("p", "text-secondary small mb-3", "6 अंकों का PIN टाइप करें या पूरा PIN paste करें।"));

  const pinRoot = el("div", "rai-pin-input");
  pinRoot.dataset.pinMasked = "true";
  const fields = el("div", "rai-pin-input__fields");
  fields.setAttribute("role", "group");
  fields.setAttribute("aria-label", "Transaction PIN");
  for (let i = 0; i < 6; i += 1) {
    const input = el("input", "pin-box rai-pin-input__box");
    input.id = `demo-pin-${i + 1}`;
    input.type = "password";
    input.inputMode = "numeric";
    input.pattern = "[0-9]*";
    input.autocomplete = "off";
    input.maxLength = 1;
    input.setAttribute("aria-label", `PIN digit ${i + 1} of 6`);
    fields.append(input);
  }
  const hidden = el("input");
  hidden.type = "hidden";
  hidden.dataset.pinValue = "";
  pinRoot.append(fields, hidden);
  demo.append(pinRoot);

  const actions = el("div", "d-flex flex-wrap gap-2 mt-3");
  const clear = el("button", "btn btn-sm btn-outline-secondary", "Clear PIN");
  clear.type = "button";
  const toggle = el("button", "btn btn-sm btn-outline-secondary", "Show digits");
  toggle.type = "button";
  actions.append(clear, toggle);
  demo.append(actions);

  const output = el("div", "playground-output mt-3");
  output.setAttribute("aria-live", "polite");
  output.textContent = "PIN status: खाली";
  demo.append(output);
  card.append(demo);

  const note = el("p", "playground-card__note", "Demo केवल local input को test करता है। PIN कहीं submit या store नहीं होता।");
  card.append(note);

  const instance = new PinInput(pinRoot, { masked: true });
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

function renderDatePickerCard() {
  const card = el("section", "playground-card playground-card--live");
  card.id = "date-picker";
  const header = el("div", "playground-card__header");
  const identity = el("div", "playground-card__identity");
  identity.append(el("span", "playground-card__number", "02"));
  const heading = el("div");
  heading.append(
    el("h2", "playground-card__title", "DatePicker"),
    el("p", "playground-card__description", "Calendar popup with min/max limits, disabled dates और format support.")
  );
  identity.append(heading);
  header.append(identity, el("span", "playground-status playground-status--live", "Live component"));
  card.append(header);

  const demo = el("div", "playground-live-demo");
  const picker = el("div", "rai-date-picker");
  picker.dataset.min = "2026-12-01";
  picker.dataset.max = "2027-12-31";
  picker.dataset.disabledDates = '["2026-12-25"]';
  picker.dataset.displayFormat = "d/m/Y";

  const label = el("label", "form-label fw-semibold", "Select a date");
  label.htmlFor = "demo-date-input";
  const wrap = el("div", "rai-date-picker__control-wrap");
  const input = el("input", "form-control rai-date-picker__input");
  input.id = "demo-date-input";
  input.type = "text";
  input.readOnly = true;
  input.placeholder = "DD/MM/YYYY";
  input.autocomplete = "off";
  input.dataset.raiDatePickerInput = "";
  input.setAttribute("aria-haspopup", "dialog");
  input.setAttribute("aria-expanded", "false");

  const toggle = el("button", "rai-date-picker__toggle");
  toggle.type = "button";
  toggle.dataset.raiDatePickerToggle = "";
  toggle.setAttribute("aria-label", "Open calendar");
  toggle.textContent = "▦";
  wrap.append(input, toggle);

  const calendar = el("div", "rai-date-picker__calendar");
  calendar.dataset.raiDatePickerCalendar = "";
  calendar.hidden = true;
  calendar.setAttribute("role", "dialog");
  calendar.setAttribute("aria-label", "Choose date");

  const calHeader = el("div", "rai-date-picker__header");
  const previous = el("button", "rai-date-picker__nav", "‹");
  previous.type = "button";
  previous.dataset.raiDatePickerPrev = "";
  previous.setAttribute("aria-label", "Previous month");
  const selectors = el("div", "rai-date-picker__selectors");
  const month = el("select", "form-select form-select-sm");
  month.dataset.raiDatePickerMonth = "";
  month.setAttribute("aria-label", "Month");
  const year = el("select", "form-select form-select-sm");
  year.dataset.raiDatePickerYear = "";
  year.setAttribute("aria-label", "Year");
  selectors.append(month, year);
  const next = el("button", "rai-date-picker__nav", "›");
  next.type = "button";
  next.dataset.raiDatePickerNext = "";
  next.setAttribute("aria-label", "Next month");
  calHeader.append(previous, selectors, next);

  const weekdays = el("div", "rai-date-picker__weekdays");
  weekdays.setAttribute("aria-hidden", "true");
  for (const day of ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]) weekdays.append(el("span", "", day));
  const days = el("div", "rai-date-picker__days");
  days.dataset.raiDatePickerDays = "";

  const footer = el("div", "rai-date-picker__footer");
  const clear = el("button", "", "Clear");
  clear.type = "button";
  clear.dataset.raiDatePickerClear = "";
  const today = el("button", "", "Today");
  today.type = "button";
  today.dataset.raiDatePickerToday = "";
  footer.append(clear, today);

  calendar.append(calHeader, weekdays, days, footer);
  wrap.append(calendar);
  picker.append(label, wrap);
  demo.append(picker);

  const output = el("div", "playground-output mt-3");
  output.setAttribute("aria-live", "polite");
  output.textContent = "Selected date: कोई तारीख नहीं";
  demo.append(output);
  card.append(demo);

  card.append(el("p", "playground-card__note", "Demo limits: 01/12/2026 से 31/12/2027। 25/12/2026 को disabled रखा गया है। Date local browser पर ही रहती है।"));

  const instance = new DatePicker(picker);
  input.addEventListener("change", () => {
    output.textContent = instance.getValue()
      ? `Selected date: ${input.value} (ISO: ${instance.getValue()})`
      : "Selected date: कोई तारीख नहीं";
  });
  return card;
}

function renderStatusDialogCard() {
  const card = el("section", "playground-card playground-card--live");
  card.id = "status-dialog";
  const header = el("div", "playground-card__header");
  const identity = el("div", "playground-card__identity");
  identity.append(el("span", "playground-card__number", "03"));
  const heading = el("div");
  heading.append(
    el("h2", "playground-card__title", "StatusDialog"),
    el("p", "playground-card__description", "Bootstrap modal based status feedback: Success, Failed, Pending, Warning और Location.")
  );
  identity.append(heading);
  header.append(identity, el("span", "playground-status playground-status--live", "Live component"));
  card.append(header);

  const demo = el("div", "playground-live-demo");
  demo.append(el("p", "text-secondary small mb-3", "किसी भी button पर क्लिक करके अलग-अलग dialog states देखें।"));
  const buttons = el("div", "d-flex flex-wrap gap-2");
  const output = el("div", "playground-output mt-3");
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
    const button = el("button", className, label);
    button.type = "button";
    button.addEventListener("click", action);
    buttons.append(button);
  }
  demo.append(buttons, output);
  card.append(demo, el("p", "playground-card__note", "सभी dialogs local demo हैं। Warning में Yes/Cancel callbacks जाँचे जा सकते हैं; कोई backend action नहीं होता।"));
  return card;
}

function createStatusDialogMarkup() {
  const modal = el("div", "modal fade rai-status-dialog");
  modal.id = "admin-ui-status-dialog";
  modal.tabIndex = -1;
  modal.setAttribute("aria-hidden", "true");
  modal.setAttribute("aria-labelledby", "admin-ui-status-title");
  modal.setAttribute("aria-describedby", "admin-ui-status-message");

  const dialog = el("div", "modal-dialog modal-dialog-centered rai-status-dialog-dialog");
  const content = el("div", "modal-content rai-status-dialog-content rai-status-dialog-success");
  content.dataset.statusContent = "";

  const body = el("div", "modal-body rai-status-dialog-body");
  const badge = el("div", "rai-status-dialog-icon-badge");
  badge.dataset.statusIcon = "";
  badge.setAttribute("aria-hidden", "true");
  const animation = el("img", "rai-status-dialog-animation");
  animation.dataset.statusGif = "";
  animation.dataset.gifSuccess = "/assets/status-dialog/success.gif";
  animation.dataset.gifFailed = "/assets/status-dialog/failed.gif";
  animation.dataset.gifPending = "/assets/status-dialog/pending.gif";
  animation.dataset.gifWarning = "/assets/status-dialog/error_yellow.gif";
  animation.dataset.gifLocation = "/assets/status-dialog/location_map.gif";
  animation.src = animation.dataset.gifSuccess;
  animation.alt = "success status";
  badge.append(animation);

  const title = el("h3", "rai-status-dialog-title");
  title.id = "admin-ui-status-title";
  title.dataset.statusTitle = "";
  const message = el("p", "rai-status-dialog-message");
  message.id = "admin-ui-status-message";
  message.dataset.statusMessage = "";

  const actions = el("div", "rai-status-dialog-actions");
  const primary = el("button", "btn rai-status-dialog-primary-button", "OK");
  primary.type = "button";
  primary.dataset.statusPrimary = "";
  const secondary = el("button", "btn rai-status-dialog-secondary-button", "Cancel");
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

function createOtpDialogMarkup() {
  const modal = el("div", "modal fade rai-otp-modal");
  modal.id = "admin-ui-otp-modal";
  modal.tabIndex = -1;
  modal.setAttribute("aria-labelledby", "adminUiOtpTitle");
  modal.setAttribute("aria-hidden", "true");
  modal.dataset.defaultTimer = "10";
  modal.dataset.defaultTopImage = "https://bot.kotfumes.com/assets/app/images/otp_top_graphic.webp";

  const dialog = el("div", "modal-dialog modal-dialog-centered otp-modal-dialog");
  const content = el("div", "modal-content otp-modal");
  const close = el("button", "otp-close-btn", "×");
  close.type = "button";
  close.dataset.otpClose = "";
  close.setAttribute("aria-label", "Close verification dialog");
  close.hidden = true;

  const banner = el("div", "otp-banner");
  banner.dataset.otpBanner = "";
  const image = el("img", "otp-graphic");
  image.dataset.otpTopImage = "";
  image.alt = "OTP verification";
  banner.append(image);

  const body = el("div", "modal-body");
  const header = el("div", "text-center otp-header");
  const title = el("h4", "otp-title", "Verify OTP");
  title.id = "adminUiOtpTitle";
  const subtitle = el("p", "otp-subtext mb-0", "We have sent a 6-digit verification code to");
  subtitle.dataset.otpSubtitle = "";
  const mobileRow = el("div", "otp-mobile-row");
  const mobile = el("strong", "otp-mobile", "+91 98765 43210");
  mobile.dataset.otpMobile = "";
  const edit = el("button", "otp-edit-btn", "Edit");
  edit.type = "button";
  edit.dataset.otpEdit = "";
  edit.hidden = true;
  mobileRow.append(mobile, edit);
  header.append(title, subtitle, mobileRow);

  const inputs = el("div", "otp-inputs");
  inputs.dataset.otpInputs = "";
  inputs.setAttribute("role", "group");
  inputs.setAttribute("aria-label", "OTP verification code");
  for (let i = 0; i < 6; i += 1) {
    const input = el("input", "otp-input");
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

  const verify = el("button", "otp-verify-btn");
  verify.type = "button";
  verify.dataset.otpVerify = "";
  verify.disabled = true;
  const verifyLabel = el("span", "", "Verify OTP");
  verifyLabel.dataset.otpVerifyLabel = "";
  verify.append(verifyLabel, el("span", "", "→"));

  const divider = el("div", "otp-divider");
  const prompt = el("span", "", "Didn't receive the code?");
  prompt.dataset.otpResendPrompt = "";
  divider.append(prompt);

  const resendWrap = el("div", "otp-resend-wrapper text-center");
  const resend = el("button", "otp-resend-btn", "Resend OTP ");
  resend.type = "button";
  resend.dataset.otpResend = "";
  resend.disabled = true;
  const countdown = el("span", "", "(00:10)");
  countdown.dataset.otpCountdown = "";
  resend.append(countdown);
  resendWrap.append(resend);

  body.append(header, inputs, verify, divider, resendWrap);
  content.append(close, banner, body);
  dialog.append(content);
  modal.append(dialog);
  return modal;
}

function renderOtpManagerCard() {
  const card = el("section", "playground-card playground-card--live");
  card.id = "otp-manager";
  const header = el("div", "playground-card__header");
  const identity = el("div", "playground-card__identity");
  identity.append(el("span", "playground-card__number", "04"));
  const heading = el("div");
  heading.append(
    el("h2", "playground-card__title", "OtpManager"),
    el("p", "playground-card__description", "OTP entry, paste, verification/resend callbacks और countdown वाला Bootstrap dialog.")
  );
  identity.append(heading);
  header.append(identity, el("span", "playground-status playground-status--live", "Live component"));
  card.append(header);

  const demo = el("div", "playground-live-demo");
  demo.append(el("p", "text-secondary small mb-3", "यह simulated demo है। कोई SMS नहीं भेजा जाएगा और server पर OTP verify नहीं होगा।"));
  const actions = el("div", "d-flex flex-wrap gap-2");
  const open = el("button", "btn btn-sm btn-success", "Open OTP Dialog");
  open.type = "button";
  const output = el("div", "playground-output mt-3");
  output.setAttribute("aria-live", "polite");
  output.textContent = "Demo तैयार है। OTP dialog खोलें।";
  actions.append(open);
  demo.append(actions, output);
  card.append(demo, el("p", "playground-card__note", "Test: कोई भी 6 digits डालकर Verify करें। Resend timer केवल 10 seconds का है। Edit Mobile और Close callbacks भी उपलब्ध हैं।"));

  // The modal markup is appended to the document after this card is rendered.
  // Create OtpManager lazily on the first click, when its modal element exists.
  let manager = null;
  open.addEventListener("click", () => {
    manager ??= new OtpManager({ modalId: "admin-ui-otp-modal", otpLength: 6, timer: 10 });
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

function renderPendingCard(component) {
  const card = el("section", "playground-card");
  card.id = component.id;
  const header = el("div", "playground-card__header");
  const identity = el("div", "playground-card__identity");
  identity.append(el("span", "playground-card__number", component.number));
  const heading = el("div");
  heading.append(
    el("h2", "playground-card__title", component.title),
    el("p", "playground-card__description", component.description)
  );
  identity.append(heading);
  header.append(identity, el("span", "playground-status", "Coming next"));
  card.append(header);

  const checklist = el("div", "playground-checks mt-4");
  checklist.append(el("h3", "", "Planned test cases"));
  const list = el("ul", "");
  for (const item of component.checks) list.append(el("li", "", item));
  checklist.append(list);
  card.append(checklist);
  return card;
}

/** Render the shared Core component test bench inside the Demo Admin app. */
export function renderComponentsPlayground(root) {
  if (!root) throw new TypeError("A root element is required.");

  document.body.className = "playground-body";
  const page = el("main", "components-playground");
  const topbar = el("nav", "playground-topbar");
  const brand = el("a", "playground-brand", "Universal Admin UI");
  brand.href = "/";
  const back = el("a", "playground-back", "← Login preview");
  back.href = "/";
  topbar.append(brand, back);

  const intro = el("header", "playground-intro");
  intro.append(
    el("span", "playground-eyebrow", "DEMO ADMIN · CORE COMPONENTS"),
    el("h1", "", "Component Playground"),
    el("p", "", "यहाँ Core के reusable components को live interact करके test किया जा सकता है। सभी demo interactions local sample data पर चलते हैं।")
  );

  const summary = el("div", "playground-summary");
  for (const [value, labelText] of [["04", "Components"], ["04", "Live demos"], ["Demo", "No backend required"]]) {
    const item = el("div", "playground-summary__item");
    item.append(el("strong", "", value), el("span", "", labelText));
    summary.append(item);
  }

  const grid = el("div", "playground-grid");
  grid.append(renderPinInputCard(), renderDatePickerCard(), renderStatusDialogCard(), renderOtpManagerCard());
  for (const component of componentCards) grid.append(renderPendingCard(component));

  const footer = el("footer", "playground-footer");
  footer.textContent = "कोई real OTP, PIN verification या backend request नहीं भेजी जाती।";

  page.append(topbar, intro, summary, grid, footer, createStatusDialogMarkup(), createOtpDialogMarkup());
  root.replaceChildren(page);
  document.title = "Component Playground — Universal Admin UI";
  return page;
}
