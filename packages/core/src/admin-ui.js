import { ComponentRegistry } from "./components/component-registry.js";
import { Router } from "./router/router.js";

/**
 * Public framework facade consumed by host applications.
 */
export class AdminUI {
  constructor({ root, services = {}, onError = null } = {}) {
    this.components = new ComponentRegistry();
    this.router = new Router({
      root,
      components: this.components,
      services,
      onError,
    });
  }

  component(name, ComponentClass) {
    this.components.register(name, ComponentClass);
    return this;
  }

  create(name, props = {}, context = {}) {
    return this.components.create(name, props, context);
  }

  start() {
    this.router.start();
    return this;
  }

  destroy() {
    this.router.stop();
  }
}
