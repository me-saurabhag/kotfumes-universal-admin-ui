import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AdminUI, ComponentRegistry, UIComponent, UIButton, UIStatCard } from "../packages/core/src/index.js";

class SamplePage {
  constructor(context) { this.context = context; this.root = null; }
  render() {
    this.root = document.createElement("main");
    this.root.id = "sample-page";
    return this.root;
  }
  destroy() { this.root?.remove(); this.root = null; }
}

class SampleBehaviour {
  constructor(page) { this.page = page; this.mounted = false; this.destroyed = false; }
  mount() { this.mounted = true; }
  destroy() { this.destroyed = true; this.page = null; }
}

describe("Class-based component contracts", () => {
  it("registers component classes and creates independent instances", () => {
    const registry = new ComponentRegistry();
    registry.register("button", UIButton);
    const first = registry.create("button", { label: "One" });
    const second = registry.create("button", { label: "Two" });
    expect(first).toBeInstanceOf(UIButton);
    expect(second).not.toBe(first);
    expect(first.render().textContent).toBe("One");
    expect(second.render().textContent).toBe("Two");
  });

  it("rejects duplicate and unknown component names", () => {
    const registry = new ComponentRegistry();
    registry.register("button", UIButton);
    expect(() => registry.register("button", UIButton)).toThrow(/already registered/);
    expect(() => registry.create("missing")).toThrow(/not registered/);
  });

  it("updates and destroys a button component", () => {
    const button = new UIButton({ id: "save-button", label: "Save" });
    const element = button.render();
    button.update({ label: "Saved", disabled: true });
    expect(element.textContent).toBe("Saved");
    expect(element.disabled).toBe(true);
    button.destroy();
    expect(button.destroyed).toBe(true);
    expect(button.element).toBeNull();
  });

  it("binds an onClick callback supplied during update", () => {
    const callback = vi.fn();
    const button = new UIButton({ label: "Click" });
    const element = button.render();
    button.update({ onClick: callback });
    element.click();
    expect(callback).toHaveBeenCalledOnce();
    button.destroy();
  });

  it("renders stat cards with the supplied stable ID", () => {
    const card = new UIStatCard({ id: "users-stat", label: "Users", value: 10 });
    const element = card.render();
    expect(element.id).toBe("users-stat");
    expect(element.textContent).toContain("Users");
    expect(element.textContent).toContain("10");
    card.update({ value: 12 });
    expect(element.textContent).toContain("12");
    card.destroy();
  });

  it("exposes UIComponent as a reusable base contract", () => {
    const component = new UIComponent();
    expect(component.signal.aborted).toBe(false);
    component.destroy();
    expect(component.signal.aborted).toBe(true);
  });
});

describe("Router Page and Behaviour lifecycle", () => {
  let root;
  let admin;

  beforeEach(() => {
    document.body.innerHTML = '<div id="app"></div>';
    root = document.querySelector("#app");
    window.history.replaceState({}, "", "/");
  });

  afterEach(() => {
    admin?.destroy();
    admin = null;
  });

  it("renders a Page, mounts its Behaviour and destroys both on navigation", async () => {
    const mounted = vi.fn();
    const destroyed = vi.fn();

    class Behaviour extends SampleBehaviour {
      mount() { super.mount(); mounted(); }
      destroy() { super.destroy(); destroyed(); }
    }

    admin = new AdminUI({ root, onError: (error) => { throw error; } });
    admin.router
      .register({ path: "/", page: SamplePage, behaviour: Behaviour })
      .register({ path: "/next", page: SamplePage });

    expect(await admin.router.navigate("/")).toBe(true);
    expect(root.querySelector("#sample-page")).not.toBeNull();
    expect(mounted).toHaveBeenCalledTimes(1);

    expect(await admin.router.navigate("/next")).toBe(true);
    expect(destroyed).toHaveBeenCalledTimes(1);
    expect(root.querySelector("#sample-page")).not.toBeNull();
  });

  it("cancels and cleans a pending Page when another navigation starts", async () => {
    let finishMount;
    const destroyed = vi.fn();

    class SlowBehaviour {
      mount() {
        return new Promise((resolve) => { finishMount = resolve; });
      }
      destroy() { destroyed(); }
    }

    admin = new AdminUI({ root });
    admin.router
      .register({ path: "/slow", page: SamplePage, behaviour: SlowBehaviour })
      .register({ path: "/next", page: SamplePage });

    const pendingNavigation = admin.router.navigate("/slow");
    await Promise.resolve();
    expect(await admin.router.navigate("/next")).toBe(true);
    expect(destroyed).toHaveBeenCalledOnce();
    finishMount();
    expect(await pendingNavigation).toBe(false);
    expect(root.querySelector("#sample-page")).not.toBeNull();
    expect(destroyed).toHaveBeenCalledOnce();
  });

  it("resolves route parameters and query values into Page Context", async () => {
    let received;
    class ContextPage extends SamplePage {
      render() {
        received = this.context.route;
        return super.render();
      }
    }

    admin = new AdminUI({ root });
    admin.router.register({ path: "/users/:userId", page: ContextPage });
    expect(await admin.router.navigate("/users/42?tab=profile")).toBe(true);
    expect(received.params.userId).toBe("42");
    expect(received.query.tab).toBe("profile");
  });

  it("cleans a Page if its mount fails", async () => {
    const destroyed = vi.fn();
    class FailingBehaviour {
      mount() { throw new Error("mount failed"); }
      destroy() { destroyed(); }
    }
    const onError = vi.fn();
    admin = new AdminUI({ root, onError });
    admin.router.register({ path: "/", page: SamplePage, behaviour: FailingBehaviour });
    expect(await admin.router.navigate("/")).toBe(false);
    expect(destroyed).toHaveBeenCalledTimes(1);
    expect(root.childElementCount).toBe(0);
    expect(onError).toHaveBeenCalledOnce();
  });
});
