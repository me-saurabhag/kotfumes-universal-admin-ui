import { UIComponent } from "./ui-component.js";

/** Reusable dashboard statistic card; layout columns belong to the Page. */
export class UIStatCard extends UIComponent {
  render() {
    if (this.element) return this.element;

    const card = document.createElement("article");
    card.className = this.props.className ?? "card h-100";
    if (this.props.id) card.id = this.props.id;

    const body = document.createElement("div");
    body.className = "card-body";

    const label = document.createElement("p");
    label.className = "text-body-secondary small mb-2";
    label.textContent = String(this.props.label ?? "");

    const value = document.createElement("p");
    value.className = "h3 mb-0";
    value.textContent = String(this.props.value ?? "");

    body.append(label, value);
    card.append(body);
    this.element = card;
    this.valueElement = value;
    return card;
  }

  update(nextProps = {}) {
    super.update(nextProps);
    if (!this.element) return this.render();

    if ("label" in nextProps) {
      const label = this.element.querySelector(".small");
      if (label) label.textContent = String(this.props.label ?? "");
    }
    if ("value" in nextProps && this.valueElement) {
      this.valueElement.textContent = String(this.props.value ?? "");
    }
    if ("className" in nextProps) this.element.className = this.props.className ?? "";
    return this.element;
  }

  destroy() {
    super.destroy();
    this.valueElement = null;
  }
}
