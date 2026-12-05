import { afterEach, describe, expect, it, vi } from "vitest";
import {
  AdminUI,
  ComponentRegistry,
  UIButton,
  UIStatCard,
  UITextInput,
} from "../packages/core/src/index.js";

afterEach(() => {
  document.body.replaceChildren();
  window.history.replaceState({}, "", "/");
});

describe("Class-based Component API", () => {
  it("registers component classes and creates a fresh instance for every call", () => {
    const registry = new ComponentRegistry();
    registry.register("button", UIButton);

    const first = registry.create("button", { label: "First" });
    const second = registry.create("button", { label: "Second" });

    expect(first).toBeInstanceOf(UIButton);
    expect(second).toBeInstanceOf(UIButton);
    expect(first).not.toBe(second);
    expect(() => registry.register("button", UIButton)).toThrow(/already registered/);
    expect(() => registry.create("missing")).toThrow(/not registered/);
  });

  it("renders and updates a button using stable props", () => {
    const button = new UIButton({
      id: "save-user-btn",
      label: "Save User",
      className: "btn btn-primary",
    });
    const element = button.render();

    expect(element.id).toBe("save-user-btn");
    expect(element.textContent).toBe("Save User");

    button.update({ label: "Saved", disabled: true });
    expect(element.textContent).toBe("Saved");
    expect(element.disabled).toBe(true);

    button.destroy();
    expect(element.isConnected).toBe(false);
  });

  it("cleans component callback listeners on destroy", () => {
    const onClick = vi.fn();
    const button = new UIButton({ label: "Run", onClick });
    const element = button.render();

    element.click();
    expect(onClick).toHaveBeenCalledTimes(1);

    button.destroy();
    element.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("requires explicit unique IDs for reusable text inputs", () => {
    const input = new UITextInput({
      id: "user-email",
      label: "Email",
      type: "email",
      value: "person@example.com",
    });
    const wrapper = input.render();

    expect(wrapper.querySelector("#user-email").type).toBe("email");
    expect(wrapper.querySelector("label").htmlFor).toBe("user-email");
    expect(() => new UITextInput().render()).toThrow(/requires a unique id/);
    input.destroy();
  });

  it("updates a statistics card without replacing its DOM node", () => {
    const card = new UIStatCard({ id: "stat-users", label: "Users", value: "10" });
    const element = card.render();

    card.update({ value: "11" });
    expect(card.element).toBe(element);
    expect(element.querySelector(".h3").textContent).toBe("11");
    card.destroy();
  });
});

describe("AdminUI Router lifecycle", () => {
  it("renders, mounts and destroys a Page/Behaviour pair in order", async () => {
    const root = document.createElement("div");
    document.body.append(root);
    const calls = [];

    class TestPage {
      constructor(context) {
        this.context = context;
        this.element = null;
      }
      render() {
        calls.push("render");
        this.element = document.createElement("main");
        this.element.id = "test-page";
        return this.element;
      }
      destroy() {
        calls.push("page-destroy");
        this.element?.remove();
      }
    }

    class TestBehaviour {
      constructor(page, context) {
        this.page = page;
        this.context = context;
      }
      mount() {
        calls.push("mount");
      }
      destroy() {
        calls.push("behaviour-destroy");
      }
    }

    const admin = new AdminUI({ root });
    admin.router.register({ path: "/test/:id", page: TestPage, behaviour: TestBehaviour });

    await admin.router.navigate("/test/42", { replace: true });
    expect(root.querySelector("#test-page")).not.toBeNull();
    expect(admin.router.current.route.params.id).toBe("42");
    expect(calls).toEqual(["render", "mount"]);

    await admin.router.navigate("/test/43");
    expect(calls.slice(2)).toEqual(["behaviour-destroy", "page-destroy", "render", "mount"]);

    admin.destroy();
    expect(calls.slice(-2)).toEqual(["behaviour-destroy", "page-destroy"]);
    expect(root.children).toHaveLength(0);
  });

  it("rejects duplicate route paths and reports missing routes", async () => {
    const root = document.createElement("div");
    const onError = vi.fn();
    const admin = new AdminUI({ root, onError });
    class Page {
      render() { return document.createElement("main"); }
    }

    admin.router.register({ path: "/one", page: Page });
    expect(() => admin.router.register({ path: "/one", page: Page })).toThrow(/already registered/);
    await expect(admin.router.navigate("/missing")).resolves.toBe(false);
    expect(onError).toHaveBeenCalledOnce();
    admin.destroy();
  });
});
