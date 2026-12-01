import { PinInput } from "@universal-admin-ui/core";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const componentCards = [
  {
    id: "date-picker", number: "02", title: "DatePicker",
    description: "Calendar popup, month/year navigation और date restrictions.",
    checks: ["Min और max date", "Disabled dates", "Today और clear", "Display format"],
  },
  {
    id: "status-dialog", number: "03", title: "StatusDialog",
    description: "Success, Failed, Pending, Warning और Location dialogs.",
    checks: ["सभी पाँच dialog types", "Primary / secondary callbacks", "Cancellable mode", "Auto close"],
  },
  {
    id: "otp-manager", number: "04", title: "OtpManager",
    description: "OTP entry, verification callback, resend callback और countdown.",
    checks: ["4–8 digit OTP", "Paste OTP", "Verify loading state", "Resend countdown"],
  },
];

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
  for (const [value, labelText] of [["04", "Components"], ["01", "Live demo"], ["Demo", "No backend required"]]) {
    const item = el("div", "playground-summary__item");
    item.append(el("strong", "", value), el("span", "", labelText));
    summary.append(item);
  }

  const grid = el("div", "playground-grid");
  grid.append(renderPinInputCard());
  for (const component of componentCards) grid.append(renderPendingCard(component));

  const footer = el("footer", "playground-footer");
  footer.textContent = "कोई real OTP, PIN verification या backend request नहीं भेजी जाती।";

  page.append(topbar, intro, summary, grid, footer);
  root.replaceChildren(page);
  document.title = "Component Playground — Universal Admin UI";
  return page;
}
