import { afterEach, describe, expect, it, vi } from "vitest";
import { Router } from "../packages/core/src/router/router.js";
import { ComponentRegistry } from "../packages/core/src/components/component-registry.js";

afterEach(() => {
  document.body.replaceChildren();
  window.history.replaceState({}, "", "/");
});

describe("Router lifecycle", () => {
  it("renders, mounts, resolves params and destroys the previous route", async () => {
    const root = document.createElement("div");
    document.body.append(root);
    const calls = [];

    class DetailPage {
      constructor(context) { this.context = context; }
      render() {
        const element = document.createElement("main");
        element.id = "detail-page";
        element.textContent = this.context.route.params.id;
        return element;
      }
      destroy() { calls.push("page:destroy"); }
    }
    class DetailBehaviour {
      constructor(page, context) { this.page = page; this.context = context; }
      mount() { calls.push(`mount:${this.context.route.params.id}`); }
      destroy() { calls.push("behaviour:destroy"); }
    }

    const router = new Router({ root, components: new ComponentRegistry() });
    router.register({ path: "/users/:id", page: DetailPage, behaviour: DetailBehaviour });
    expect(await router.navigate("/users/42")).toBe(true);
    expect(root.querySelector("#detail-page").textContent).toBe("42");
    expect(router.current.route.params.id).toBe("42");

    class NextPage {
      render() { const element = document.createElement("main"); element.id = "next"; return element; }
      destroy() { calls.push("next:destroy"); }
    }
    router.register({ path: "/next", page: NextPage });
    expect(await router.navigate("/next")).toBe(true);
    expect(root.querySelector("#next")).not.toBeNull();
    expect(calls).toEqual(["mount:42", "behaviour:destroy", "page:destroy"]);
    router.stop();
  });

  it("cleans partially created pages when mount fails", async () => {
    const root = document.createElement("div");
    document.body.append(root);
    const onError = vi.fn();
    const destroy = vi.fn();
    class Page {
      render() { const element = document.createElement("div"); element.id = "partial"; return element; }
      destroy() { destroy(); }
    }
    class Behaviour {
      mount() { throw new Error("mount failed"); }
      destroy() {}
    }
    const router = new Router({ root, components: new ComponentRegistry(), onError });
    router.register({ path: "/broken", page: Page, behaviour: Behaviour });
    expect(await router.navigate("/broken")).toBe(false);
    expect(destroy).toHaveBeenCalledOnce();
    expect(root.childElementCount).toBe(0);
    expect(onError).toHaveBeenCalledOnce();
  });

  it("does not navigate to a route explicitly marked disabled", async () => {
    const root = document.createElement("div");
    const onError = vi.fn();
    class Page { render() { return document.createElement("div"); } }
    const router = new Router({ root, components: new ComponentRegistry(), onError });
    router.register({ path: "/disabled", page: Page, meta: { enabled: false } });
    expect(await router.navigate("/disabled")).toBe(false);
    expect(onError).toHaveBeenCalledOnce();
  });
});
