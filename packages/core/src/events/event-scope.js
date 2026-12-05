/**
 * Owns listeners for one Page/Behaviour/Component instance.
 * Destroying one scope never removes listeners owned by another scope.
 */
export class EventScope {
  constructor() {
    this.controller = new AbortController();
    this.destroyed = false;
  }

  get signal() {
    return this.controller.signal;
  }

  listen(target, eventName, callback, options = {}) {
    if (this.destroyed) {
      throw new Error("Cannot add an event listener to a destroyed EventScope.");
    }

    if (!target || typeof target.addEventListener !== "function") {
      throw new TypeError("Event target must support addEventListener().");
    }

    target.addEventListener(eventName, callback, {
      ...options,
      signal: this.signal,
    });

    return callback;
  }

  destroy() {
    if (this.destroyed) return;
    this.controller.abort();
    this.destroyed = true;
  }
}
