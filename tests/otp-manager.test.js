import { afterEach, describe, expect, it, vi } from "vitest";
import { Modal } from "bootstrap";
import OtpManager from "../packages/core/src/components/otp-manager.js";

afterEach(() => {
  document.body.innerHTML = "";
  vi.restoreAllMocks();
  vi.useRealTimers();
});

function mount() {
  const modal = document.createElement("div");
  modal.id = "admin-ui-otp-modal";
  modal.dataset.defaultTimer = "10";
  modal.innerHTML = '<div data-otp-banner><img data-otp-top-image></div><h4 class="otp-title"></h4><p data-otp-subtitle></p><strong data-otp-mobile></strong><button data-otp-edit hidden></button><div data-otp-inputs></div><button data-otp-verify><span data-otp-verify-label></span></button><div data-otp-resend-prompt></div><button data-otp-resend>Resend OTP <span data-otp-countdown></span></button><button data-otp-close hidden></button>';
  const inputs = document.createElement("div");
  inputs.dataset.otpInputs = "";
  for (let i = 0; i < 6; i += 1) {
    const input = document.createElement("input");
    input.dataset.otpDigit = "";
    inputs.append(input);
  }
  modal.querySelector("[data-otp-inputs]").replaceWith(inputs);
  document.body.append(modal);
  const instance = { show: vi.fn(), hide: vi.fn(), dispose: vi.fn(), _config: {} };
  vi.spyOn(Modal, "getOrCreateInstance").mockReturnValue(instance);
  return { modal, instance, manager: new OtpManager({ modalId: modal.id, timer: 10 }) };
}

describe("OtpManager", () => {
  it("opens with host-provided details and starts resend countdown", () => {
    const { modal, instance, manager } = mount();
    manager.open({ mobile: "+91 98765 43210", timer: 10, isCancellable: true });
    expect(modal.querySelector("[data-otp-mobile]").textContent).toBe("+91 98765 43210");
    expect(modal.querySelector("[data-otp-countdown]").textContent).toBe("(00:10)");
    expect(modal.querySelector("[data-otp-resend]").disabled).toBe(true);
    expect(instance.show).toHaveBeenCalledOnce();
    manager.destroy();
  });

  it("accepts pasted digits and calls host verification callback", async () => {
    const { modal, manager } = mount();
    const onVerify = vi.fn().mockResolvedValue(undefined);
    manager.open({ timer: 0, onVerify });
    const first = modal.querySelector("[data-otp-digit]");
    const paste = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(paste, "clipboardData", { value: { getData: () => "12a4567" } });
    first.dispatchEvent(paste);
    expect(manager.getOtp()).toBe("124567");
    expect(modal.querySelector("[data-otp-verify]").disabled).toBe(false);
    await manager.handleVerify();
    expect(onVerify).toHaveBeenCalledWith("124567");
    manager.destroy();
  });

  it("calls resend callback only after countdown reaches zero", async () => {
    vi.useFakeTimers();
    const { modal, manager } = mount();
    const onResend = vi.fn().mockResolvedValue(undefined);
    manager.open({ timer: 2, onResend });
    await manager.handleResend();
    expect(onResend).not.toHaveBeenCalled();
    vi.advanceTimersByTime(2000);
    await manager.handleResend();
    expect(onResend).toHaveBeenCalledOnce();
    manager.destroy();
  });
});