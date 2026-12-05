import { ComponentsPlayground } from "./components-playground.js";

/** Page lifecycle adapter for the class-based interactive playground renderer. */
export class ComponentsPlaygroundPage {
  constructor(context) {
    this.context = context;
    this.root = context.root;
    this.element = null;
  }

  render() {
    if (this.element) return this.element;
    this.element = ComponentsPlayground.render(this.root);
    return this.element;
  }

  destroy() {
    this.element?.remove();
    this.element = null;
    this.root = null;
    this.context = null;
  }
}
