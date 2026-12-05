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

    if (this.props.title) {
      const heading = document.createElement(this.props.headingTag ?? "h5");
      heading.className = this.props.titleClassName ?? "card-title";
      heading.textContent = String(this.props.title);
      body.append(heading);
    }

    if (this.props.content instanceof Node) {
      body.append(this.props.content);
    } else if (this.props.content !== undefined && this.props.content !== null) {
      const content = document.createElement("p");
      content.className = "card-text";
      content.textContent = String(this.props.content);
      body.append(content);
    }

    card.append(body);
    this.element = card;
    return card;
  }

  update(nextProps = {}) {
    super.update(nextProps);
    if (!this.element) return this.render();

    const replacement = new UICard(this.props, this.context);
    const nextElement = replacement.render();
    this.element.replaceWith(nextElement);
    this.element = nextElement;
    replacement.element = null;
    replacement.destroy();
    return this.element;
  }
}
