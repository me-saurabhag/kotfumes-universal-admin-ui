# StatusDialog

`StatusDialog` provides Bootstrap 5.3 modal feedback for common operation states. It owns presentation only; the host application owns business operations and supplies callbacks.

## Import

```js
import { StatusDialog } from "@universal-admin-ui/core";
import "@universal-admin-ui/core/styles/status-dialog.css";
```

Bootstrap's JavaScript and CSS must be available in the host app. The modal markup must be present once in the page; see `createStatusDialogMarkup()` in the Demo Admin Component Playground for the required data attributes.

## Methods

```js
StatusDialog.success({ title, message, onOk, isCancellable, autoClose });
StatusDialog.failed({ title, message, onOk, isCancellable, autoClose });
StatusDialog.pending({ title, message, onOk, isCancellable, autoClose });
StatusDialog.location({ title, message, onOk, isCancellable, autoClose });
StatusDialog.warning({ title, message, yesText, cancelText, onYes, onCancel, isCancellable });
StatusDialog.dismiss();
```

- `isCancellable` allows closing via backdrop and Escape; defaults to `false` except warning.
- `autoClose` is a positive duration in milliseconds for automatic dismissal.
- `onOk`, `onYes`, and `onCancel` are host callbacks; the component does not make API calls.
- `dismiss()` closes the active dialog and clears its auto-close timer.
- All dynamic title and message values are assigned with `textContent`.

## Demo

Open `/components` in Demo Admin and use the StatusDialog buttons to preview all five states, callback behavior, and the two-second auto-close example.