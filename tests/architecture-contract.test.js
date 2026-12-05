import { afterEach, describe, expect, it, vi } from "vitest";
import { ComponentRegistry, UIButton, Router, UIComponent } from "../packages/core/src/index.js";

afterEach(() => {
  document.body.innerHTML = "";
  window.history.replaceState({}, "", "/");
});

describe("Component contracts", () => {
  it("creates a new class instance for each registry create call", () => {
    class TestComponent extends UIComponent {
      render() {
        this.element = document.createElement("div");
        this.element.textContent = this.props.label;
        return this.element;
      }
    }
    const registry = new ComponentRegistry();
    registry.register("test", TestComponent);
    const first = registry.create("test", { label: "one" });
    const second = registry.create("test", { label: "two" });
    expect(first).not.toBe(second);
    expect(first.render().textContent).toBe("one");
    expect(second.render().textContent).toBe("two");
    expect(() => registry.register("test", TestComponent)).toThrow(/already registered/);
    expect(() => registry.create("missing")).toThrow(/not registered/);
  });

  it("updates a button instance and removes it on destroy", () => {
    const button = new UIButton({ id: "save", label: "Save" });
    const element = button.render();
    button.update({ label: "Saved", disabled: true });
    expect(button.render()).toBe(element);
    expect(element.textContent).toBe("Saved");
    expect(element.disabled).toBe(true);
    button.destroy();
    expect(element.isConnected).toBe(false);
  });
});

describe("Router lifecycle contract", () => {
  it("passes route params and destroys the previous behaviour before its page", async () => {
    const root = document.createElement("div");
    document.body.append(root);
    const calls = [];

    class ItemPage {
      constructor(context) { this.context = context; this.element = null; }
      render() {
        this.element = document.createElement("main");
        this.element.textContent = this.context.route.params.id;
        return this.element;
      }
      destroy() { calls.push("page:destroy"); this.element?.remove(); }
    }
    class ItemBehaviour {
      constructor(page, context) { this.page = page; this.context = context; }
      mount() { calls.push(`behaviour:mount:${this.context.route.params.id}`); }
      destroy() { calls.push("behaviour:destroy"); }
    }
    class HomePage {
      render() { return document.createElement("main"); }
      destroy() { calls.push("home:destroy"); }
    }

    const router = new Router({ root });
    router.register({ path: "/items/:id", page: ItemPage, behaviour: ItemBehaviour });
    router.register({ path: "/", page: HomePage });

    await expect(router.navigate("/items/42?tab=details")).resolves.toBe(true);
    expect(root.textContent).toBe("42");
    expect(router.current.route.query.tab).toBe("details");

    await expect(router.navigate("/")).resolves.toBe(true);
    expect(calls).toEqual(["behaviour:mount:42", "behaviour:destroy", "page:destroy"]);
    router.stop();
    expect(calls.at(-1)).toBe("home:destroy");
  });

  it("cleans up a page when rendering fails", async () => {
    const root = document.createElement("div");
    const onError = vi.fn();
    const destroyed = vi.fn();
    class BrokenPage {
      render() { throw new Error("render failed"); }
      destroy() { destroyed(); }
    }
    const router = new Router({ root, onError });
    router.register({ path: "/broken", page: BrokenPage });
    await expect(router.navigate("/broken")).resolves.toBe(false);
    expect(onError).toHaveBeenCalledOnce();
    expect(destroyed).toHaveBeenCalledOnce();
    router.stop();
  });
});
