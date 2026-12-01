function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const componentCards = [
  {
    id: "pin-input",
    number: "01",
    title: "PinInput",
    description: "Masked / unmasked digit input, keyboard navigation, paste, clear और completion state.",
    checks: ["4–8 digit PIN", "Paste full PIN", "Backspace और arrow keys", "Disabled / invalid state"],
    note: "Core component integration अगला चरण है।",
  },
  {
    id: "date-picker",
    number: "02",
    title: "DatePicker",
    description: "Calendar popup, month/year navigation और date restrictions.",
    checks: ["Min और max date", "Disabled dates", "Today और clear", "Display format"],
    note: "Core component integration अगला चरण है।",
  },
  {
    id: "status-dialog",
    number: "03",
    title: "StatusDialog",
    description: "Success, Failed, Pending, Warning और Location dialogs.",
    checks: ["सभी पाँच dialog types", "Primary / secondary callbacks", "Cancellable mode", "Auto close"],
    note: "Core component integration अगला चरण है।",
  },
  {
    id: "otp-manager",
    number: "04",
    title: "OtpManager",
    description: "OTP entry, verification callback, resend callback और countdown.",
    checks: ["4–8 digit OTP", "Paste OTP", "Verify loading state", "Resend countdown"],
    note: "Core component integration अगला चरण है।",
  },
];

function renderComponentCard(component) {
  const card = el("section", "playground-card");
  card.id = component.id;
  card.dataset.component = component.id;

  const header = el("div", "playground-card__header");
  const identity = el("div", "playground-card__identity");
  identity.append(
    el("span", "playground-card__number", component.number),
    el("div", "playground-card__heading")
  );
  identity.lastChild.append(
    el("h2", "playground-card__title", component.title),
    el("p", "playground-card__description", component.description)
  );
  header.append(identity, el("span", "playground-status", "Integration pending"));
  card.append(header);

  const demo = el("div", "playground-demo-slot");
  demo.dataset.demoSlot = component.id;
  demo.append(
    el("span", "playground-demo-slot__icon", "＋"),
    el("strong", "", "Component demo area"),
    el("p", "", "यहाँ वास्तविक Core component mount होगा।")
  );
  card.append(demo);

  const checklist = el("div", "playground-checks");
  checklist.append(el("h3", "", "Test checklist"));
  const list = el("ul", "");
  for (const item of component.checks) list.append(el("li", "", item));
  checklist.append(list);
  card.append(checklist, el("p", "playground-card__note", component.note));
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
    el("p", "", "यह एक dedicated test page है। चारों reusable components के demos और test cases यहीं रखे जाएँगे, ताकि हर module को अलग-अलग verify किया जा सके।")
  );

  const summary = el("div", "playground-summary");
  summary.append(
    el("div", "playground-summary__item", ""),
    el("div", "playground-summary__item", ""),
    el("div", "playground-summary__item", "")
  );
  summary.children[0].append(el("strong", "", "04"), el("span", "", "Components"));
  summary.children[1].append(el("strong", "", "Core"), el("span", "", "Reusable modules"));
  summary.children[2].append(el("strong", "", "Demo"), el("span", "", "No backend required"));

  const grid = el("div", "playground-grid");
  for (const component of componentCards) grid.append(renderComponentCard(component));

  const footer = el("footer", "playground-footer");
  footer.textContent = "Demo interactions will use local sample data only. कोई real OTP, PIN या backend request नहीं भेजी जाएगी।";

  page.append(topbar, intro, summary, grid, footer);
  root.replaceChildren(page);
  document.title = "Component Playground — Universal Admin UI";
  return page;
}
