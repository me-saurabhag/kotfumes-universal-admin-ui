/**
 * DatePicker
 * Dependency-free calendar input. Date values are stored as local YYYY-MM-DD.
 */
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const pad = (value) => String(value).padStart(2, "0");
const toISO = (date) => `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;

function parseISO(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day ? date : null;
}

function formatDate(date, format) {
  const values = { Y: date.getFullYear(), m: pad(date.getMonth()+1), d: pad(date.getDate()), n: date.getMonth()+1, j: date.getDate() };
  return String(format || "Y-m-d").replace(/[Ymdnj]/g, (token) => values[token]);
}

function parseDisplay(value, format) {
  if (!value) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return parseISO(value);
  const tokens = String(format || "Y-m-d").match(/[Ymdnj]/g) || [];
  const parts = value.match(/\d+/g) || [];
  if (tokens.length !== parts.length) return null;
  const values = {};
  tokens.forEach((token, index) => { values[token] = Number(parts[index]); });
  return parseISO(`${values.Y || new Date().getFullYear()}-${pad(values.m || values.n || 1)}-${pad(values.d || values.j || 1)}`);
}

export default class DatePicker {
  constructor(root) {
    this.root = typeof root === "string" ? document.querySelector(root) : root;
    if (!this.root) throw new Error("DatePicker: a valid root element is required.");
    this.input = this.root.querySelector("[data-rai-date-picker-input]");
    this.calendar = this.root.querySelector("[data-rai-date-picker-calendar]");
    this.days = this.root.querySelector("[data-rai-date-picker-days]");
    this.monthSelect = this.root.querySelector("[data-rai-date-picker-month]");
    this.yearSelect = this.root.querySelector("[data-rai-date-picker-year]");
    if (!this.input || !this.calendar || !this.days || !this.monthSelect || !this.yearSelect) {
      throw new Error("DatePicker: required calendar markup is missing.");
    }

    this.abort = new AbortController();
    this.min = parseISO(this.root.dataset.min || "");
    this.max = parseISO(this.root.dataset.max || "");
    try { this.disabledDates = JSON.parse(this.root.dataset.disabledDates || "[]"); }
    catch { this.disabledDates = []; }
    this.format = this.root.dataset.displayFormat || "Y-m-d";
    this.selected = parseDisplay(this.input.value, this.format);
    this.view = this.selected ? new Date(this.selected.getFullYear(), this.selected.getMonth(), 1) : new Date();
    this.today = new Date();
    this.today.setHours(0, 0, 0, 0);
    this.opened = false;
    this.monthSelect.replaceChildren(...MONTHS.map((month, index) => {
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = month;
      return option;
    }));
    this.bind();
    this.render();
    this.close();
  }

  bind() {
    const opts = { signal: this.abort.signal };
    this.root.addEventListener("click", (event) => this.handleClick(event), opts);
    this.monthSelect.addEventListener("change", () => {
      this.view = new Date(this.view.getFullYear(), Number(this.monthSelect.value), 1);
      this.render();
    }, opts);
    this.yearSelect.addEventListener("change", () => {
      this.view = new Date(Number(this.yearSelect.value), this.view.getMonth(), 1);
      this.render();
    }, opts);
    document.addEventListener("click", (event) => {
      if (!this.root.contains(event.target)) this.close();
    }, opts);
    this.root.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && this.opened) {
        this.close();
        this.input.focus();
      }
    }, opts);
  }

  isDisabled(date) {
    const iso = toISO(date);
    return (this.min && date < this.min) || (this.max && date > this.max) || this.disabledDates.includes(iso);
  }

  handleClick(event) {
    const target = event.target;
    if (target.closest("[data-rai-date-picker-toggle]") || target === this.input) {
      event.preventDefault();
      this.opened ? this.close() : this.open();
      return;
    }
    if (target.closest("[data-rai-date-picker-prev]")) {
      this.view = new Date(this.view.getFullYear(), this.view.getMonth()-1, 1);
      this.render();
      return;
    }
    if (target.closest("[data-rai-date-picker-next]")) {
      this.view = new Date(this.view.getFullYear(), this.view.getMonth()+1, 1);
      this.render();
      return;
    }
    if (target.closest("[data-rai-date-picker-clear]")) { this.setDate(null); return; }
    if (target.closest("[data-rai-date-picker-today]")) {
      if (!this.isDisabled(this.today)) this.setDate(new Date(this.today));
      return;
    }
    const dayButton = target.closest("[data-date]");
    if (dayButton && !dayButton.disabled) {
      const date = parseISO(dayButton.dataset.date);
      if (date) {
        this.view = new Date(date.getFullYear(), date.getMonth(), 1);
        this.setDate(date);
      }
    }
  }

  render() {
    this.monthSelect.value = String(this.view.getMonth());
    const year = this.view.getFullYear();
    const from = this.min ? Math.min(this.min.getFullYear(), year) : year - 100;
    const to = this.max ? Math.max(this.max.getFullYear(), year) : year + 20;
    this.yearSelect.replaceChildren();
    for (let value = from; value <= to; value += 1) {
      const option = document.createElement("option");
      option.value = String(value);
      option.textContent = String(value);
      this.yearSelect.append(option);
    }
    this.yearSelect.value = String(year);
    this.days.replaceChildren();

    const first = new Date(year, this.view.getMonth(), 1);
    const start = new Date(year, this.view.getMonth(), 1 - first.getDay());
    for (let index = 0; index < 42; index += 1) {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "rai-date-picker__day";
      button.textContent = String(date.getDate());
      button.dataset.date = toISO(date);
      button.setAttribute("aria-label", date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }));
      if (date.getMonth() !== this.view.getMonth()) button.classList.add("is-outside");
      if (toISO(date) === toISO(this.today)) button.classList.add("is-today");
      if (this.selected && toISO(date) === toISO(this.selected)) {
        button.classList.add("is-selected");
        button.setAttribute("aria-pressed", "true");
      }
      button.disabled = Boolean(this.isDisabled(date));
      this.days.append(button);
    }
  }

  open() {
    this.opened = true;
    this.calendar.hidden = false;
    this.input.setAttribute("aria-expanded", "true");
    this.render();
  }

  close() {
    this.opened = false;
    this.calendar.hidden = true;
    this.input.setAttribute("aria-expanded", "false");
  }

  setDate(date) {
    this.selected = date ? new Date(date.getFullYear(), date.getMonth(), date.getDate()) : null;
    this.input.value = this.selected ? formatDate(this.selected, this.format) : "";
    this.input.dataset.isoValue = this.selected ? toISO(this.selected) : "";
    this.input.dispatchEvent(new Event("change", { bubbles: true }));
    this.input.dispatchEvent(new Event("input", { bubbles: true }));
    this.render();
    this.close();
  }

  getValue() { return this.selected ? toISO(this.selected) : ""; }
  destroy() { this.abort.abort(); this.close(); }
}
