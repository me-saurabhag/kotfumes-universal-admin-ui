/**
 * Small class-based SPA router.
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
    this.started = false;
    this.navigationVersion = 0;
    this.popStateHandler = () => {
      this.navigate(`${window.location.pathname}${window.location.search}${window.location.hash}`, {
        fromHistory: true,
      });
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
      meta,
      matcher: this.createMatcher(normalizedPath),
    });

    return this;
  }

  start() {
    if (this.started) return this;

    window.addEventListener("popstate", this.popStateHandler);
    this.started = true;
    this.navigate(`${window.location.pathname}${window.location.search}`, {
      replace: true,
      initial: true,
    });

    return this;
  }

  async navigate(target, { replace = false, fromHistory = false, initial = false } = {}) {
    const version = ++this.navigationVersion;
    const url = new URL(target, window.location.origin);

    if (url.origin !== window.location.origin) {
      throw new Error("Router only supports same-origin navigation.");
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

    this.destroyCurrent();

    const controller = new AbortController();
    const active = { page: null, behaviour: null, controller, route: null };
    this.current = active;
    const routeContext = {
      path: match.route.path,
      url,
      params: match.params,
      query: Object.fromEntries(url.searchParams.entries()),
      meta: match.route.meta,
    };

    active.route = routeContext;

    const context = {
      root: this.root,
      components: this.components,
      services: this.services,
      route: routeContext,
      signal: controller.signal,
    };

    let page = null;
    let behaviour = null;

    try {
      page = new match.route.page(context);
      active.page = page;
      const element = page.render();
      const ElementClass = this.root.ownerDocument?.defaultView?.Element ?? globalThis.Element;

      if (!ElementClass || !(element instanceof ElementClass)) {
        throw new TypeError("Page.render() must return a DOM Element.");
      }

      if (version !== this.navigationVersion || controller.signal.aborted) {
        page.destroy?.();
        if (this.current === active) this.current = null;
        controller.abort();
        return false;
      }

      this.root.replaceChildren(element);

      if (match.route.behaviour) {
        behaviour = new match.route.behaviour(page, context);
        active.behaviour = behaviour;
        const mountResult = behaviour.mount?.();

        if (mountResult && typeof mountResult.then === "function") {
          await mountResult;
        }
      }

      if (version !== this.navigationVersion || controller.signal.aborted) {
        behaviour?.destroy?.();
        page.destroy?.();
        if (this.current === active) this.current = null;
        controller.abort();
        return false;
      }

      active.page = page;
      active.behaviour = behaviour;

      if (!fromHistory) {
        const method = replace || initial ? "replaceState" : "pushState";
        window.history[method]({}, "", `${url.pathname}${url.search}${url.hash}`);
      }

      return true;
    } catch (error) {
      controller.abort();
      if (this.current === active) this.current = null;
      try {
        behaviour?.destroy?.();
      } catch (cleanupError) {
        this.handleError(cleanupError);
      }
      try {
        page?.destroy?.();
      } catch (cleanupError) {
        this.handleError(cleanupError);
      }
      if (version === this.navigationVersion) this.root.replaceChildren();
      this.handleError(error);
      return false;
    }
  }

  resolve(url) {
    for (const route of this.routes) {
      const match = route.matcher.regex.exec(url.pathname);
      if (!match) continue;

      const params = {};
      route.matcher.keys.forEach((key, index) => {
        params[key] = decodeURIComponent(match[index + 1]);
      });

      return { route, params };
    }

    return null;
  }

  normalizePath(path) {
    if (typeof path !== "string" || !path.startsWith("/")) {
      throw new TypeError("Route path must be an absolute path beginning with /.");
    }

    if (path.length > 1) return path.replace(/\/+$/, "");
    return path;
  }

  createMatcher(path) {
    const keys = [];
    const escaped = path
      .split("/")
      .map((segment) => {
        if (segment.startsWith(":")) {
          keys.push(segment.slice(1));
          return "([^/]+)";
        }
        return segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      })
      .join("/");

    return {
      keys,
      regex: new RegExp(`^${escaped}/?$`),
    };
  }

  destroyCurrent() {
    if (!this.current) return;

    const { behaviour, page, controller } = this.current;
    controller.abort();

    try {
      behaviour?.destroy?.();
    } finally {
      page?.destroy?.();
      this.current = null;
    }
  }

  handleError(error) {
    if (typeof this.onError === "function") {
      this.onError(error);
      return;
    }

    console.error("[Universal Admin UI Router]", error);
  }

  stop() {
    if (this.started) {
      window.removeEventListener("popstate", this.popStateHandler);
      this.started = false;
    }

    this.navigationVersion += 1;
    this.destroyCurrent();
    this.root.replaceChildren();
  }
}
