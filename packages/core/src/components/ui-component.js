/**
 * Base contract for reusable Universal Admin UI components.
 * Components own their DOM, listeners and child component instances.
 */
export class UIComponent {
  constructor(props = {}, context = {}) {
    this.props = { ...props };
    this.context = context;
    this.element = null;
    this.abortController = new AbortController();
    this.destroyed = false;
  }

  render() {
    throw new Error(`${this.constructor.name}.render() must be implemented.`);
  }

  update(nextProps = {}) {
    if (this.destroyed) {
      throw new Error("Cannot update a destroyed component.");
    }

    this.props = { ...this.props, ...nextProps };
    return this.element;
  }

  get signal() {
    return this.abortController.signal;
  }

  destroy() {
    if (this.destroyed) return;

    this.abortController.abort();
    this.element?.remove();
    this.element = null;
    this.context = null;
    this.destroyed = true;
  }
}
