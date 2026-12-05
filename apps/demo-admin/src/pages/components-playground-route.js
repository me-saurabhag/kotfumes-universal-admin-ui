import { renderComponentsPlayground } from "./components-playground.js";
/** Compatibility adapter for the existing live component showcase. */
export class ComponentsPlaygroundPage {
  constructor(context) { this.context = context; this.element = null; }
  render() {
    if (this.element) return this.element;
    const detachedRoot = document.createElement("div");
    renderComponentsPlayground(detachedRoot);
    this.element = detachedRoot.firstElementChild;
    if (!this.element) throw new Error("Components Playground did not render a Page Element.");
    return this.element;
  }
  destroy() { this.element?.remove(); this.element = null; this.context = null; }
}
