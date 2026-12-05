import { UIComponent } from "./ui-component.js";

/** Accessible Bootstrap button component. */
export class UIButton extends UIComponent {
  render() {
    if (this.element) return this.element;

    const button = document.createElement("button");
    button.type = this.props.type ?? "button";
    button.className = this.props.className ?? "btn btn-primary";
    if (this.props.id) button.id = this.props.id;
    button.textContent = String(this.props.label ?? "");
    button.disabled = Boolean(this.props.disabled);
    if (this.props.ariaLabel) button.setAttribute("aria-label", this.props.ariaLabel);

    if (typeof this.props.onClick === "function") {
      button.addEventListener("click", (event) => this.props.onClick(event), {
        signal: this.signal,
      });
    }

    this.element = button;
    return button;
  }

  update(nextProps = {}) {
    super.update(nextProps);
    if (!this.element) return this.render();

    if ("label" in nextProps) this.element.textContent = String(this.props.label ?? "");
    if ("disabled" in nextProps) this.element.disabled = Boolean(this.props.disabled);
    if ("className" in nextProps) this.element.className = this.props.className ?? "";
    if ("type" in nextProps) this.element.type = this.props.type ?? "button";
    if ("id" in nextProps) this.element.id = this.props.id ?? "";
    return this.element;
  }
}
