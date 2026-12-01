# Core Page and UI Helpers

These helpers are framework-independent Vanilla JavaScript modules. Import them from the Core public entry point:

```js
import { BasePage, LocationAwarePage, ViewBinding, LocationManager, Loader, FieldError, Toast, Validation } from "@universal-admin/core";
```

## Page foundation

Extend `BasePage` for ordinary pages. It provides a root element, scoped query helpers, abortable event registration, form value/FormData access, field access/update, submit-button loading state and lifecycle cleanup.

```js
class UsersPage extends BasePage {
  init() {
    this.attachFormHelpers(this.query("#user-form"));
    this.on(this.query("#user-form"), "submit", event => this.save(event));
    return true;
  }
}
```

Call `destroy()` when the page is removed. It aborts listeners registered through `on()`.

Use `LocationAwarePage` only where browser location is explicitly required. Call `requestLocation()` or `requireLocation({ onError })`; location is never requested automatically. Browser location/accuracy is informational and must not be used as proof for security-sensitive authorization. Geolocation generally requires HTTPS (localhost is allowed for development).

## ViewBinding

`new ViewBinding(root)` indexes IDs in a document/container. Methods: `refresh()`, `get(id)`, `has(id)`, `getAllIds()`, `getValue(id)`, `setValue(id,value)`, `getField(name)`, `getFieldValue(name,{trim})`, `getFieldValues()`, `getInvalidFields()`, `checkValidity()`.

## LocationManager

Use `LocationManager.getInstance()`. Methods: `requestLocation(options)` / `start(options)`, `getLocation()`, `hasLocation()`, `getAccuracy()`, `isAccurate(maxAccuracy)`, `clear()`. Requests are explicit and concurrent requests share the pending browser request.

## Loader

`Loader.show(title,message)`, `Loader.update(title,message)`, `Loader.dismiss()`, `Loader.reset()`. The reference counter prevents one overlapping operation from hiding another operation's loader. Always pair each `show()` with one `dismiss()` in a `finally` block.

## FieldError

`FieldError.bind(form)` returns a cleanup callback. `FieldError.validate(form)` validates native constraints and focuses the first invalid field. `FieldError.show(field,message)`, `FieldError.clear(field)`, `FieldError.clearAll(container)`, and `FieldError.showServerErrors(form,errors)` support field feedback. Server errors are expected as an object keyed by HTML form field name.

## Toast

Static methods: `Toast.success/info/warning/error(message,title?,duration?)`, alias `Toast.failed()`, `Toast.show(type,message,title?,duration?)`, `Toast.dismiss(id)`, `Toast.clear()`. Text is inserted as text, not HTML.

## Validation

`Validation.test(value,rule)` provides non-invasive checks. `Validation.init()` optionally installs the legacy String prototype helpers (`isValidMobile`, `isNumber`, `isValidEmail`, `isValidPassword`, `isValidPinCode`, `isValidAadhaar`, `isUuid4`, `isBlank`, `isNumeric`, `isInteger`, `isPositiveNumber`, `isPositiveInteger`, `isNonNegativeNumber`). Prototype installation is opt-in. Aadhaar validation checks format only, not identity or authenticity.

All client-side validation is convenience feedback only. The backend must validate all input independently.
