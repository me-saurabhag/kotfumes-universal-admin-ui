# StatusDialog

`StatusDialog` provides Bootstrap 5.3 modal feedback for common operation states. It owns presentation only; the host application owns business operations and supplies callbacks.

## Import

```js
import { StatusDialog } from "@universal-admin-ui/core";
import "@universal-admin-ui/core/styles/status-dialog.css";
```

Bootstrap's JavaScript and CSS must be available in the host app. Include the modal markup once in the page. The modal's icon area can contain an image with `data-status-gif` and the five GIF source attributes. The bundled asset paths are:

- `/assets/status-dialog/success.gif`
- `/assets/status-dialog/failed.gif`
- `/assets/status-dialog/pending.gif`
- `/assets/status-dialog/error_yellow.gif`
- `/assets/status-dialog/location_map.gif`

The five original GIF animations are included in this package under `packages/core/assets/status-dialog/`. Copy them to the host app's public `assets/status-dialog` directory (Vite Demo Admin already serves them from `/assets/status-dialog/`). If a host does not provide the GIF element or its data attributes, StatusDialog falls back to its built-in SVG icon.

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

Open `/components` in Demo Admin and use the StatusDialog buttons to preview all five states, their bundled GIF animations, callback behavior, and the two-second auto-close example.
