/**
 * Class-based SPA router.
 * Owns one active Page/Behaviour pair and their navigation lifetime.
 */
export class Router {
  constructor({ root, components, services = {}, onError = null } = {}) {
    if (!root) throw new TypeError("Router requires an application root element.");

    this.root = root;
    this.components = components;
    this.services = services;
    this.onError = onError;
    this.routes = [];
    this.current = null;
    this.pending = null;
    this.started = false;
    this.navigationVersion = 0;

    this.popStateHandler = () => {
      this.navigate(`${window.location.pathname}${window.location.search}${window.location.hash}`, {
        fromHistory: true,
      });
    };

    this.clickHandler = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = event.target?.closest?.("a[href]");
      if (!anchor || anchor.target || anchor.hasAttribute("download")) return;

      let target;
      try {
        target = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (target.origin !== window.location.origin) return;
      if (!this.resolve(target)) return;

      event.preventDefault();
      this.navigate(target.href);
    };
  }

  register({ path, page, behaviour = null, meta = {} } = {}) {
    const normalizedPath = this.normalizePath(path);

    if (typeof page !== "function") {
      throw new TypeError(`Route "${normalizedPath}" requires a Page class.`);
    }

    if (behaviour !== null && typeof behaviour !== "function") {
      throw new TypeError(`Route "${normalizedPath}" behaviour must be a class.`);
    }

    if (this.routes.some((route) => route.path === normalizedPath)) {
      throw new Error(`Route "${normalizedPath}" is already registered.`);
    }

    this.routes.push({
      path: normalizedPath,
      page,
      behaviour,
      meta: { ...meta },
      matcher: this.createMatcher(normalizedPath),
    });

    return this;
  }

  start() {
    if (this.started) return this;

    window.addEventListener("popstate", this.popStateHandler);
    this.root.addEventListener("click", this.clickHandler);
    this.started = true;

    this.navigate(`${window.location.pathname}${window.location.search}`, {
      replace: true,
      initial: true,
    });

    return this;
  }

  async navigate(target, { replace = false, fromHistory = false, initial = false } = {}) {
    const version = ++this.navigationVersion;
    let url;

    try {
      url = new URL(target, window.location.origin);
      if (url.origin !== window.location.origin) {
        throw new Error("Router only supports same-origin navigation.");
      }
    } catch (error) {
      this.handleError(error);
      return false;
    }

    const match = this.resolve(url);
    if (!match) {
      this.handleError(new Error(`No route registered for "${url.pathname}".`));
      return false;
    }
    if (match.route.meta.enabled === false) {
      this.handleError(new Error(`Route "${match.route.path}" is disabled.`));
      return false;
    }

    this.cancelPending();
    this.destroyCurrent();

    const controller = new AbortController();
    const routeContext = {
      path: match.route.path,
      url,
      params: match.params,
      query: Object.fromEntries(url.searchParams.entries()),
      meta: { ...match.route.meta },
    };
    const context = {
      root: this.root,
      components: this.components,
      services: this.services,
      route: routeContext,
      signal: controller.signal,
    };

    const pending = { page: null, behaviour: null, controller, route: routeContext, context, cleaned: false };
    this.pending = pending;
    let page = null;
    let behaviour = null;
    let element = null;

    try {
      page = new match.route.page(context);
      pending.page = page;
      element = page.render();

      if (!element || element.nodeType !== 1) {
        throw new TypeError("Page.render() must return a DOM Element.");
      }

      if (version !== this.navigationVersion) {
        this.cleanupPending(pending);
        return false;
      }

      this.root.replaceChildren(element);

      if (match.route.behaviour) {
        behaviour = new match.route.behaviour(page, context);
        pending.behaviour = behaviour;
        const mountResult = behaviour.mount?.();
        if (mountResult && typeof mountResult.then === "function") await mountResult;
      }

      if (version !== this.navigationVersion) {
        this.cleanupPending(pending);
        return false;
      }

      this.current = { page, behaviour, controller, route: routeContext, context };
      if (this.pending === pending) this.pending = null;

      if (!fromHistory) {
        const method = replace || initial ? "replaceState" : "pushState";
        window.history[method]({}, "", `${url.pathname}${url.search}${url.hash}`);
      }

      return true;
    } catch (error) {
      this.cleanupPending(pending);
      if (version === this.navigationVersion) this.root.replaceChildren();
      this.handleError(error);
      return false;
    }
  }

  resolve(url) {
    const pathname = url instanceof URL ? url.pathname : String(url);
    for (const route of this.routes) {
      const match = route.matcher.regex.exec(pathname);
      if (!match) continue;

      const params = {};
      try {
        route.matcher.keys.forEach((key, index) => {
          params[key] = decodeURIComponent(match[index + 1]);
        });
      } catch {
        return null;
      }

      return { route, params };
    }

    return null;
  }

  normalizePath(path) {
    if (typeof path !== "string" || !path.startsWith("/")) {
      throw new TypeError("Route path must be an absolute path beginning with /.");
    }

    return path.length > 1 ? path.replace(/\/+$/, "") : path;
  }

  createMatcher(path) {
    const keys = [];
    const escaped = path
      .split("/")
      .map((segment) => {
        if (segment.startsWith(":")) {
          const key = segment.slice(1);
          if (!key || keys.includes(key)) {
            throw new TypeError(`Invalid route parameter in "${path}".`);
          }
          keys.push(key);
          return "([^/]+)";
        }
        return segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      })
      .join("/");

    return { keys, regex: new RegExp(`^${escaped}/?$`) };
  }

  update(context = {}) {
    if (!this.current) return false;

    const nextContext = {
      ...this.current.context,
      ...context,
      route: {
        ...this.current.route,
        ...(context.route ?? {}),
      },
    };

    this.current.page?.update?.(nextContext);
    this.current.behaviour?.update?.(nextContext);
    this.current.context = nextContext;
    this.current.route = nextContext.route;
    return true;
  }

  cleanupPending(pending) {
    if (!pending || pending.cleaned) return;
    pending.cleaned = true;
    this.cleanupInstances(pending.behaviour, pending.page, pending.controller);
    if (this.pending === pending) this.pending = null;
  }

  cancelPending() {
    if (this.pending) this.cleanupPending(this.pending);
  }

  cleanupInstances(behaviour, page, controller) {
    controller?.abort();

    try {
      behaviour?.destroy?.();
    } catch (error) {
      this.handleError(error);
    }

    try {
      page?.destroy?.();
    } catch (error) {
      this.handleError(error);
    }
  }

  destroyCurrent() {
    if (!this.current) return;

    const current = this.current;
    this.current = null;
    this.cleanupInstances(current.behaviour, current.page, current.controller);
  }

  handleError(error) {
    if (typeof this.onError === "function") {
      try {
        this.onError(error);
      } catch (handlerError) {
        console.error("[Universal Admin UI Router error handler]", handlerError);
      }
      return;
    }

    console.error("[Universal Admin UI Router]", error);
  }

  stop() {
    if (this.started) {
      window.removeEventListener("popstate", this.popStateHandler);
      this.root.removeEventListener("click", this.clickHandler);
      this.started = false;
    }

    this.navigationVersion += 1;
    this.cancelPending();
    this.destroyCurrent();
    this.root.replaceChildren();
  }
}
