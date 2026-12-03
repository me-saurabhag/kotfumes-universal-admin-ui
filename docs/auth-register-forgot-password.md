# Registration and Forgot Password Pages

## Scope

The Demo Admin application now includes two additional authentication pages:
- Registration at `/register`
- Password reset at `/forgot-password`

Both pages are application-level pages under `apps/demo-admin`. They are not part of Framework Core and do not contain Laravel-specific code.

## Design variants

Each page supports `v1`, `v2`, `v3`, and `v4` through its own `variant` configuration.

- **V1:** KotBot-inspired dark split-panel design, preserving the existing reusable Admin UI registration look and field structure.
- **V2:** Newsroom branding and editorial color treatment.
- **V3:** Learning-portal branding with a warm, restrained palette.
- **V4:** Minimal centered card, with no split brand panel.

Set `auth.register.variant` or `auth.forgotPassword.variant` independently. The default is `v1`.

## Registration fields

The default registration form contains:
- Full name
- Email address
- Country calling code
- Mobile number
- Optional referral code

Country calling codes are submitted without a leading plus sign. The default options are India (+91), United States (+1), and United Kingdom (+44). Host applications can replace these options in configuration.

## Password reset fields

The form follows the existing reusable Admin UI password recovery view:
- Email address
- New password
- Re-type password

The browser enforces a minimum password length of eight characters and the controller checks that the two password values match. Password values are never trimmed or written to browser storage.

## Backend integration boundary

The backend endpoints and response formats for registration and password reset have not been confirmed. Therefore, the pages do not guess URLs, request payload contracts, OTP endpoints, or response fields.

The Host Application can handle submissions by listening for:
- `admin-ui:register-submit`
- `admin-ui:forgot-password-submit`

Each event bubbles from the rendered page and is cancelable. Call `event.preventDefault()` synchronously when the Host Application takes responsibility for the submission. The event detail contains `values`, `formData`, `kind`, `variant`, `setLoading(loading)`, and `showFeedback(message, type)`.

Example:

```js
document.addEventListener("admin-ui:register-submit", async (event) => {
  event.preventDefault();
  const { values, setLoading, showFeedback } = event.detail;
  setLoading(true);
  try {
    // Call the Host Application's confirmed registration service here.
    // Do not move backend response mapping into Framework Core.
    console.info("Registration form submitted", Object.keys(values));
  } catch (error) {
    showFeedback(error.message || "Registration failed.");
  } finally {
    setLoading(false);
  }
});
```

The example deliberately does not log form values or assume an API endpoint. Replace the placeholder with the verified backend contract.

## Configuration

Example:

```js
auth: {
  register: {
    enabled: true,
    variant: "v1",
    // Override fields, branding, copy, and country options as needed.
  },
  forgotPassword: {
    enabled: true,
    variant: "v1",
  },
}
```
