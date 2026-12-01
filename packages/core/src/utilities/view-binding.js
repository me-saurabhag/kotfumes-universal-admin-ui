/** DOM and form value helper scoped to a document or container. */
export default class ViewBinding {
  constructor(root = null) {
    this.root = root ?? (typeof document !== "undefined" ? document : null);
    this.elements = Object.create(null);
    this.refresh();
  }
  refresh() {
    this.elements = Object.create(null);
    if (!this.root?.querySelectorAll) return this;
    if (this.root.nodeType === 1 && this.root.id) this.elements[this.root.id] = this.root;
    this.root.querySelectorAll("[id]").forEach(el => { if (el.id) this.elements[el.id] = el; });
    return this;
  }
  get(id) { return this.elements[id] ?? null; }
  has(id) { return Boolean(this.get(id)); }
  getAllIds() { return Object.keys(this.elements); }
  getValue(id) {
    const el = this.get(id); if (!el) return null;
    if (el.matches('input[type="checkbox"]')) return el.checked;
    if (el.matches('input[type="radio"]')) {
      const radios = this.root.querySelectorAll('input[type="radio"]');
      return Array.from(radios).find(x => x.name === el.name && x.checked)?.value ?? null;
    }
    if (el.matches("select[multiple]")) return Array.from(el.selectedOptions, x => x.value);
    if (el.matches('input[type="file"]')) return el.files;
    return "value" in el ? el.value : null;
  }
  setValue(id, value) {
    const el = this.get(id); if (!el) return false;
    if (el.matches('input[type="checkbox"]')) {
      el.checked = typeof value === "boolean" ? value : Array.isArray(value) ? value.map(String).includes(String(el.value)) : String(value) === String(el.value);
      return true;
    }
    if (el.matches('input[type="radio"]')) {
      Array.from(this.root.querySelectorAll('input[type="radio"]')).filter(x => x.name === el.name).forEach(x => { x.checked = String(x.value) === String(value); });
      return true;
    }
    if (el.matches("select[multiple]")) {
      const values = new Set((Array.isArray(value) ? value : [value]).map(String));
      Array.from(el.options).forEach(x => { x.selected = values.has(String(x.value)); }); return true;
    }
    if (el.matches('input[type="file"]')) { if (value == null || value === "") { el.value = ""; return true; } return false; }
    if (!("value" in el)) return false;
    el.value = value ?? ""; return true;
  }
  getField(name) {
    const form = this.root?.elements ? this.root : this.root?.querySelector?.("form");
    return form?.elements?.namedItem(name) ?? null;
  }
  getFieldValue(name, { trim = true } = {}) {
    const field = this.getField(name); if (!field) return null;
    if (typeof RadioNodeList !== "undefined" && field instanceof RadioNodeList) {
      const controls = Array.from(field);
      if (controls[0]?.type === "radio") return field.value || null;
      if (controls[0]?.type === "checkbox") return controls.filter(x => x.checked).map(x => x.value);
      return field.value ?? null;
    }
    if (field.matches?.('input[type="checkbox"]')) return field.checked;
    if (field.matches?.("select[multiple]")) return Array.from(field.selectedOptions, x => x.value);
    if (field.matches?.('input[type="file"]')) return field.files;
    if (!("value" in field)) return null;
    const value = field.value;
    if (!trim || typeof value !== "string" || field.tagName === "TEXTAREA" || ["password","hidden"].includes(field.type)) return value;
    return field.tagName === "INPUT" && ["text","email","tel","search","url"].includes(field.type) ? value.trim() : value;
  }
  getFieldValues() {
    const form = this.root?.elements ? this.root : this.root?.querySelector?.("form");
    if (!form || typeof FormData === "undefined") return {};
    const result = {};
    for (const [name, value] of new FormData(form).entries()) result[name] = Object.hasOwn(result,name) ? (Array.isArray(result[name]) ? [...result[name],value] : [result[name],value]) : value;
    return result;
  }
  getInvalidFields() {
    const form = this.root?.elements ? this.root : this.root?.querySelector?.("form");
    return form ? Array.from(form.elements).filter(x => x.willValidate && !x.validity.valid) : [];
  }
  checkValidity() {
    const form = this.root?.elements ? this.root : this.root?.querySelector?.("form");
    return form?.checkValidity?.() ?? false;
  }
}
