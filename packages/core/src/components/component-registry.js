/**
 * Stores reusable component classes and creates isolated instances.
 */
export class ComponentRegistry {
  constructor() {
    this.components = new Map();
  }

  register(name, ComponentClass) {
    const key = String(name ?? "").trim();

    if (!key) {
      throw new TypeError("A component name is required.");
    }

    if (typeof ComponentClass !== "function") {
      throw new TypeError("A component class is required.");
    }

    if (this.components.has(key)) {
      throw new Error(`Component "${key}" is already registered.`);
    }

    this.components.set(key, ComponentClass);
    return this;
  }

  create(name, props = {}, context = {}) {
    const ComponentClass = this.components.get(String(name));

    if (!ComponentClass) {
      throw new Error(`Component "${name}" is not registered.`);
    }

    return new ComponentClass(props, context);
  }

  has(name) {
    return this.components.has(String(name));
  }

  getNames() {
    return [...this.components.keys()];
  }
}
