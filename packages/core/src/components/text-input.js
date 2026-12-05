import { UIComponent } from "./ui-component.js";

/** Labelled Bootstrap text input with a stable public ID. */
export class UITextInput extends UIComponent {
  render() {
    if (this.element) return this.element;

    const wrapper = document.createElement("div");
    wrapper.className = this.props.wrapperClassName ?? "mb-3";
    if (this.props.wrapperId) wrapper.id = this.props.wrapperId;

    const inputId = this.props.id;
    if (!inputId) throw new TypeError("UITextInput requires a unique id prop.");

    if (this.props.label) {
      const label = document.createElement("label");
      label.className = this.props.labelClassName ?? "form-label";
      label.htmlFor = inputId;
      label.textContent = String(this.props.label);
      wrapper.append(label);
    }

    const input = document.createElement("input");
    input.id = inputId;
    input.name = this.props.name ?? inputId;
    input.type = this.props.type ?? "text";
    input.className = this.props.className ?? "form-control";
    input.placeholder = this.props.placeholder ?? "";
    input.required = Boolean(this.props.required);
    input.disabled = Boolean(this.props.disabled);
    if (this.props.value !== undefined) input.value = String(this.props.value);
    if (this.props.autocomplete) input.autocomplete = this.props.autocomplete;

    if (typeof this.props.onChange === "function") {
      input.addEventListener("change", (event) => this.props.onChange(event), {
        signal: this.signal,
      });
    }

    wrapper.append(input);
    this.input = input;
    this.element = wrapper;
    return wrapper;
  }

  update(nextProps = {}) {
    super.update(nextProps);
    if (!this.input) return this.render();

    if ("value" in nextProps) this.input.value = String(this.props.value ?? "");
    if ("disabled" in nextProps) this.input.disabled = Boolean(this.props.disabled);
    if ("placeholder" in nextProps) this.input.placeholder = this.props.placeholder ?? "";
    if ("required" in nextProps) this.input.required = Boolean(this.props.required);
    return this.element;
  }

  destroy() {
    super.destroy();
    this.input = null;
  }
}
