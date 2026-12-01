# OtpManager

`OtpManager` provides a reusable Bootstrap 5.3 OTP dialog. It owns OTP digit entry, format validation, loading state, and resend countdown. The host application owns OTP generation, delivery, server-side verification, mobile-number changes, and navigation.

## Import

```js
import { OtpManager } from "@universal-admin-ui/core";
import "@universal-admin-ui/core/styles/otp-dialog.css";

const otpManager = new OtpManager({ modalId: "admin-ui-otp-modal", otpLength: 6, timer: 120 });
```

Include the OTP modal markup once in the host page. The required structure and `data-otp-*` hooks are demonstrated by `createOtpDialogMarkup()` in the Demo Admin Component Playground. Bootstrap 5.3 CSS and JavaScript must be available.

## Open and callbacks

```js
otpManager.open({
  mobile: "+91 XXXXXX4589",
  timer: 120,
  isCancellable: false,
  onVerify: async (otp) => {
    // Host performs its own API request and decides whether to close.
    await verifyOtpWithYourBackend(otp);
    otpManager.close();
  },
  onResend: async () => {
    await requestNewOtpFromYourBackend();
  },
  onEditMobile: () => { /* host opens its mobile edit flow */ },
  onClose: () => { /* optional host cleanup */ },
  onError: (message, title) => { /* host displays the error */ },
});
```

## Options

- `title`, `subtitle`, `mobile`: dialog text.
- `otpLength`: must match the number of digit inputs in the modal (4–8 digits supported when markup matches).
- `timer`: resend cooldown in seconds.
- `autoSubmit`: verify automatically after all digits are entered.
- `isCancellable`: allow close button, backdrop and Escape.
- `topImage`: optional banner image URL; empty string hides the banner.
- `verifyLabel`, `verifyingLabel`, `resendLabel`, `resendPrompt`: button and prompt labels.
- `onVerify(otp)`, `onResend()`, `onEditMobile()`, `onClose()`, `onError(message, title)`: host callbacks.

## Instance methods

- `open(options)`: configure and show the dialog.
- `close()`: request Bootstrap modal dismissal.
- `getOtp()`: read the currently entered digit string.
- `clearOtp()`: clear all digit fields.
- `destroy()`: stop timers, remove event listeners, and dispose the Bootstrap modal instance.

Digit-only entry, auto-focus, arrow/backspace navigation, full-code paste, Enter-to-verify, loading protection against duplicate submits, and resend countdown are handled by the component. No API endpoint is assumed and successful verification does not automatically close the dialog.

## Demo

Open `/components` in Demo Admin and select **Open OTP Dialog**. The playground uses a simulated callback, a 10-second resend timer, and a sample mobile number. It does not send an SMS or verify a real OTP.