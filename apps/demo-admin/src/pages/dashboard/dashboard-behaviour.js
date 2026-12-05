/** Dashboard page behaviour is intentionally separate from its UI class. */
export class DashboardBehaviour {
  constructor(page, context) {
    this.page = page;
    this.context = context;
    this.abortController = new AbortController();
  }

  mount() {
    // Future dashboard subscriptions/requests belong to this page scope.
  }

  update(context = {}) {
    this.context = { ...this.context, ...context };
  }

  destroy() {
    this.abortController.abort();
    this.page = null;
    this.context = null;
  }
}
