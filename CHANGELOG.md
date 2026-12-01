# Changelog

All notable project changes will be documented here.

## [Unreleased]

### Added
- Demo Admin login UI controller separated from authentication API services.
- Host-owned authentication configuration for cookie and access-token strategies.
- Host-owned backend response mapper with example success, OTP, and error outcomes.
- Login integration documentation and response-mapper unit tests.

### Changed
- Login form now uses a semantic submit event and exposes an accessible feedback region.
- Demo Admin initializes the login controller after rendering the Login UI.

### Changed
- API Client now returns every received HTTP response in the backend-independent `{ httpStatus, response }` wrapper.
- Backend response bodies are preserved without enforcing a shared success, error, or validation schema.
- API response status helpers now inspect HTTP status only.

### Added
- ApiClientError for network failures, timeouts, and request cancellation when no HTTP response is available.
- API Client tests for 2xx, 401, 403, 422, 500, text, empty-body, and network-error responses.

## [0.1.0] - 2026-11-30

### Added
- Vitest baseline configuration and Core entry-point smoke test.
- Playwright browser-test configuration and Demo Admin startup smoke test.
- Explicit Core, Demo, unit-test, and validation scripts in the root workspace.
- Initial npm Workspaces monorepo foundation.
- Separate package boundary for Admin UI Core and Demo Admin application.
- Initial architecture and development documentation.
