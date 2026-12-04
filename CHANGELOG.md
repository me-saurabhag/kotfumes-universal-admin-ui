# Changelog

All notable project changes will be documented here.

## [Unreleased]

### Added
- Demo Admin Registration and Forgot Password pages with V1–V4 visual variants.
- Shared safe DOM renderer and lifecycle-managed auth form controller for registration and password reset.
- Host Application submission events for registration and password reset; endpoint contracts remain intentionally unassumed.
- Auth page configuration for country calling codes, optional referral code, password confirmation, and variant branding.

### Changed
- Demo Admin routes `/register` and `/forgot-password` now render their respective application pages; existing Login page remains unchanged.

### Added
- Class-based LoginPage, LoginController, and Host Application AuthService.
- LoginController event-listener cleanup through AbortController.
- Documentation for backend-managed authentication and class responsibilities.

### Changed
- Login UI markup, CSS hooks, and V1–V5 rendering variants are retained while exposing the renderer through LoginPage.
- Demo Admin now initializes the Login Module through class instances.
- Host Application authentication configuration now declares the backend-managed strategy.
- Current News Networks India cross-origin request credentials remain configured as include, pending confirmation of the backend session contract.
- Login response mapping remains Host Application-specific and illustrative until the actual backend response is supplied.

### Existing API transport behavior
- API Client returns every received HTTP response in the backend-independent { httpStatus, response } wrapper.
- Backend response bodies are preserved without enforcing a shared success, error, or validation schema.
- ApiClientError represents network failures, timeouts, and request cancellation when no HTTP response is available.

## [0.1.0] - 2026-11-30

### Added
- Vitest baseline configuration and Core entry-point smoke test.
- Playwright browser-test configuration and Demo Admin startup smoke test.
- Explicit npm Workspaces, Core, Demo, unit-test, and validation scripts.
- Initial npm Workspaces monorepo foundation.
- Separate package boundary for Admin UI Core and Demo Admin application.
- Initial architecture and development documentation.
