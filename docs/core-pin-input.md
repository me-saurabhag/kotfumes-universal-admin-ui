# PinInput

`PinInput` is a framework-independent digit-by-digit PIN field. It owns input behavior only; the host application remains responsible for validation, verification, and submission.

## Import

```js
import { PinInput } from "@universal-admin-ui/core";
```

Load the optional component stylesheet:

```js
import "@universal-admin-ui/core/styles/pin-input.css";
```

## Markup

```html
<div class="rai-pin-input" data-pin-masked="true">
  <div class="rai-pin-input__fields" role="group" aria-label="Transaction PIN">
    <input class="pin-box rai-pin-input__box" inputmode="numeric" maxlength="1">
    <input class="pin-box rai-pin-input__box" inputmode="numeric" maxlength="1">
    <input class="pin-box rai-pin-input__box" inputmode="numeric" maxlength="1">
    <input class="pin-box rai-pin-input__box" inputmode="numeric" maxlength="1">
  </div>
  <input type="hidden" name="pin" data-pin-value>
</div>
```

## Initialize

```js
const root = document.querySelector(".rai-pin-input");
const pin = new PinInput(root, { masked: true });

pin.getValue();
pin.isComplete();
pin.clear();
pin.focus();

root.addEventListener("rai:pin-input", (event) => {
  console.log(event.detail.value, event.detail.complete);
});

// Call when the owning page is destroyed
pin.destroy();
```

## Options and behavior

- `masked`: `true` displays password dots; `false` displays digits. Defaults to the `data-pin-masked` attribute (masked unless explicitly false).
- Automatically advances focus after a digit is entered.
- Supports numeric filtering, paste, Backspace, and left/right arrow navigation.
- Synchronizes the combined value into `[data-pin-value]`.
- Emits bubbling `rai:pin-input` events with `{ value, complete }`.
- Does not make network requests or verify the PIN.