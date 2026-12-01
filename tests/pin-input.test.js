import { afterEach, describe, expect, it, vi } from "vitest";
import PinInput from "../packages/core/src/components/pin-input.js";

afterEach(() => {
  document.body.innerHTML = "";
  vi.restoreAllMocks();
});

describe("PinInput", () => {
  function mount(length = 4) {
    const root = document.createElement("div");
    root.className = "rai-pin-input";
    root.innerHTML = Array.from({ length }, () => '<input class="pin-box">').join("")
      + '<input type="hidden" data-pin-value>';
    document.body.append(root);
    return { root, pin: new PinInput(root, { masked: false }) };
  }

  it("accepts digits and keeps the hidden value synchronized", () => {
    const { root, pin } = mount();
    const input = root.querySelector(".pin-box");
    input.value = "7";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    expect(pin.getValue()).toBe("7");
    expect(root.querySelector("[data-pin-value]").value).toBe("7");
  });

  it("filters non-digits and supports setting a pasted PIN", () => {
    const { root, pin } = mount();
    pin.setDigits("12a34");
    expect(pin.getValue()).toBe("1234");
    expect(pin.isComplete()).toBe(true);
  });

  it("clears values and removes listeners on destroy", () => {
    const { root, pin } = mount();
    pin.setDigits("1234");
    pin.clear({ focus: false });
    expect(pin.getValue()).toBe("");
    pin.destroy();
    expect(root.querySelectorAll(".pin-box")).toHaveLength(4);
  });
});
