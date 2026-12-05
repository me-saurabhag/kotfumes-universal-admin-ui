import { UIComponent } from "./ui-component.js";

/** Bootstrap card shell; content is supplied as a Node or safe text. */
export class UICard extends UIComponent {
  render() {
    if (this.element) return this.element;

    const card = document.createElement("section");
    card.className = this.props.className ?? "card h-100";
    if (this.props.id) card.id = this.props.id;

    const body = document.createElement("div");
    body.className = this.props.bodyClassName ?? "card-body";
    card.append(body);

    this.element = card;
    this.bodyElement = body;
    this.renderBody();
    return card;
  }

  renderBody() {
    if (!this.bodyElement) return;

    this.bodyElement.replaceChildren();

    if (this.props.title) {
      const heading = document.createElement(this.props.headingTag ?? "h5");
      heading.className = this.props.titleClassName ?? "card-title";
      heading.textContent = String(this.props.title);
      this.bodyElement.append(heading);
    }

    if (this.props.content instanceof Node) {
      this.bodyElement.append(this.props.content);
    } else if (this.props.content !== undefined && this.props.content !== null) {
      const content = document.createElement("p");
      content.className = "card-text";
      content.textContent = String(this.props.content);
      this.bodyElement.append(content);
    }
  }

  update(nextProps = {}) {
    super.update(nextProps);
    if (!this.element) return this.render();

    if ("className" in nextProps) this.element.className = this.props.className ?? "";
    if ("id" in nextProps) this.element.id = this.props.id ?? "";
    if ("bodyClassName" in nextProps) this.bodyElement.className = this.props.bodyClassName ?? "";
    if (["title", "headingTag", "titleClassName", "content"].some((key) => key in nextProps)) {
      this.renderBody();
    }

    return this.element;
  }

  destroy() {
    super.destroy();
    this.bodyElement = null;
  }
}
