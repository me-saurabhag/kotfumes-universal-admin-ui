import { afterEach, describe, expect, it, vi } from "vitest";
import { Modal } from "bootstrap";
import StatusDialog from "../packages/core/src/components/status-dialog.js";

afterEach(() => {
  StatusDialog.dismiss();
  StatusDialog.modal = null;
  StatusDialog.element = null;
  document.body.innerHTML = "";
  vi.restoreAllMocks();
});

function mount() {
  const root = document.createElement("div");
  root.id = "admin-ui-status-dialog";
  root.innerHTML = '<div data-status-content><div data-status-icon></div><h3 data-status-title></h3><p data-status-message></p><button data-status-primary></button><button data-status-secondary hidden></button></div>';
  document.body.append(root);
  const modal = { show: vi.fn(() => root.classList.add("show")), hide: vi.fn(() => root.classList.remove("show")), _config: {} };
  vi.spyOn(Modal, "getOrCreateInstance").mockReturnValue(modal);
  return { root, modal };
}

describe("StatusDialog", () => {
  it("renders success content and invokes the OK callback", () => {
    const { root, modal } = mount();
    const onOk = vi.fn();
    StatusDialog.success({ title: "Saved", message: "Your changes are saved.", onOk });
    expect(root.querySelector("[data-status-title]").textContent).toBe("Saved");
    expect(root.querySelector("[data-status-message]").textContent).toBe("Your changes are saved.");
    expect(root.querySelector("[data-status-content]").classList.contains("rai-status-dialog-success")).toBe(true);
    expect(modal.show).toHaveBeenCalledOnce();
    root.querySelector("[data-status-primary]").click();
    expect(onOk).toHaveBeenCalledOnce();
    expect(modal.hide).toHaveBeenCalledOnce();
  });

  it("configures warning buttons and invokes separate callbacks", () => {
    const { root } = mount();
    const yes = vi.fn();
    const cancel = vi.fn();
    StatusDialog.warning({ title: "Confirm", onYes: yes, onCancel: cancel });
    expect(root.querySelector("[data-status-secondary]").hidden).toBe(false);
    root.querySelector("[data-status-secondary]").click();
    expect(cancel).toHaveBeenCalledOnce();
    expect(yes).not.toHaveBeenCalled();
  });

  it("supports failed, pending, and location status variants", () => {
    const { root } = mount();
    for (const [method, type] of [["failed", "failed"], ["pending", "pending"], ["location", "location"]]) {
      StatusDialog[method]({ title: type });
      expect(root.querySelector("[data-status-content]").classList.contains(`rai-status-dialog-${type}`)).toBe(true);
      root.classList.remove("show");
    }
  });
});