# DatePicker

`DatePicker` is a dependency-free calendar input. It uses local browser dates and returns the selected value as ISO `YYYY-MM-DD`.

## Import

```js
import { DatePicker } from "@universal-admin-ui/core";
import "@universal-admin-ui/core/styles/date-picker.css";

const picker = new DatePicker(document.querySelector("[data-rai-date-picker]"));
```

## Required markup

The root needs `data-rai-date-picker` and the descendants shown below. Add the weekday row and footer controls as in the Demo Admin playground.

```html
<div class="rai-date-picker" data-min="2026-01-01" data-max="2027-12-31" data-disabled-dates='["2026-12-25"]' data-display-format="d/m/Y">
  <input class="form-control rai-date-picker__input" data-rai-date-picker-input readonly>
  <button type="button" data-rai-date-picker-toggle>Calendar</button>
  <div class="rai-date-picker__calendar" data-rai-date-picker-calendar hidden>
    <button type="button" data-rai-date-picker-prev>‹</button>
    <select data-rai-date-picker-month></select>
    <select data-rai-date-picker-year></select>
    <button type="button" data-rai-date-picker-next>›</button>
    <div class="rai-date-picker__days" data-rai-date-picker-days></div>
    <button type="button" data-rai-date-picker-clear>Clear</button>
    <button type="button" data-rai-date-picker-today>Today</button>
  </div>
</div>
```

## API and behavior

- `new DatePicker(root)` initializes one picker instance.
- `getValue()` returns the selected date as local `YYYY-MM-DD`, or an empty string.
- `setDate(date)` sets a JavaScript Date or clears the selection with `null`.
- `destroy()` removes the instance's event listeners.
- `data-min` and `data-max` define inclusive date limits.
- `data-disabled-dates` is a JSON array of ISO dates.
- `data-display-format` supports `Y`, `m`, `d`, `n`, and `j` tokens.
- The input emits bubbling `change` and `input` events after selection.
- No backend calls are made.