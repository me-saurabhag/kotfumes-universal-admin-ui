import { afterEach, describe, expect, it, vi } from "vitest";
import { ComponentRegistry } from "../packages/core/src/components/component-registry.js";
import { UIComponent } from "../packages/core/src/components/ui-component.js";
import { UIButton } from "../packages/core/src/components/button.js";
import { UITextInput } from "../packages/core/src/components/text-input.js";
import { UICard } from "../packages/core/src/components/card.js";

afterEach(() => { document.body.replaceChildren(); });

describe("ComponentRegistry", () => {
  it("registers classes and creates a fresh instance for every call", () => {
    const registry = new ComponentRegistry();
    registry.register("button", UIButton);
    const first = registry.create("button", { label: "Save" });
    const second = registry.create("button", { label: "Cancel" });
    expect(first).toBeInstanceOf(UIButton);
    expect(second).toBeInstanceOf(UIButton);
    expect(first).not.toBe(second);
    expect(first.render().textContent).toBe("Save");
    expect(second.render().textContent).toBe("Cancel");
  });

  it("rejects duplicate and unknown component names", () => {
    const registry = new ComponentRegistry();
    registry.register("button", UIButton);
    expect(() => registry.register("button", UIButton)).toThrow(/already registered/);
    expect(() => registry.create("missing")).toThrow(/not registered/);
  });
});

describe("UI components", () => {
  it("renders and updates a button without replacing its DOM node", () => {
    const button = new UIButton({ id: "save-btn", label: "Save" });
    const element = button.render();
    button.update({ label: "Saved", disabled: true });
    expect(button.render()).toBe(element);
    expect(element.textContent).toBe("Saved");
    expect(element.disabled).toBe(true);
    button.destroy();
    expect(element.isConnected).toBe(false);
  });

  it("updates Card content without replacing its root DOM element", () => {
    const card = new UICard({ id: "profile-card", title: "Profile", content: "Initial" });
    const element = card.render();
    card.update({ title: "Updated", content: "New content" });
    expect(card.render()).toBe(element);
    expect(element.id).toBe("profile-card");
    expect(element.querySelector(".card-title").textContent).toBe("Updated");
    expect(element.querySelector(".card-text").textContent).toBe("New content");
    card.destroy();
  });

  it("requires a stable ID for text inputs and cleans up callbacks", () => {
    expect(() => new UITextInput().render()).toThrow(/unique id/);
    const changed = vi.fn();
    const input = new UITextInput({ id: "user-email", label: "Email", onChange: changed });
    const element = input.render();
    document.body.append(element);
    const field = element.querySelector("#user-email");
    field.dispatchEvent(new Event("change"));
    expect(changed).toHaveBeenCalledOnce();
    input.destroy();
    field.dispatchEvent(new Event("change"));
    expect(changed).toHaveBeenCalledOnce();
  });
});
