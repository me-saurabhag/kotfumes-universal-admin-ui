# Changelog

All notable project changes will be documented here.

## [Unreleased]

### Added
- Demo Admin Registration and Forgot Password pages with V1–V4 visual variants.
- Shared safe DOM renderer and lifecycle-managed auth form controller for registration and password reset.
- Host Application submission events for registration and password reset; endpoint contracts remain intentionally unassumed.
- Auth page configuration for country calling codes, optional referral code, password confirmation, branding, colors, and copy variants.

### Architecture Rewrite
- Converted the existing Login and shared Auth page renderers into Class methods without changing the Login visual contract.
- Converted LoginController helpers, AuthResponseMapper, ApiClient transport helpers, DatePicker date helpers, StatusDialog icon generation, and Component Playground rendering into class methods.
- Added focused unit coverage for Component Registry, Component lifecycle, Page/Behaviour lifecycle, and Router cleanup.
- Added the approved Architecture Decisions reference under docs/architecture.
- Added the Core `AdminUI` facade, class-based Component Registry and SPA Router.
- Added per-instance EventScope and component lifecycle ownership.
- Moved reusable Login, Register and Forgot Password UI Pages plus their styles into Core; Demo Admin now consumes them through Core's public exports.
- Added reusable Button, Card, Text Input and Statistics Card components.
- Added separate Dashboard Page and Dashboard Behaviour classes using Bootstrap's responsive grid.
- Registered Demo Admin pages through the Core Router while preserving the existing Login presentation.
- Added route adapters for Login, Register and Forgot Password so their controllers participate in Router lifecycle.
- Kept backend-specific AuthService and response mapping in the Demo Admin application.
