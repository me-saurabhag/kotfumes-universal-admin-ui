import { renderComponentsPlayground } from "./components-playground.js";
export class ComponentsPlaygroundPage {
  constructor(context) { this.context = context; this.root = context.root; this.element = null; }
  render() { renderComponentsPlayground(this.root); this.element = this.root.firstElementChild ?? this.root; return this.element; }
  destroy() { this.element?.remove(); this.element = null; this.root = null; this.context = null; }
}
