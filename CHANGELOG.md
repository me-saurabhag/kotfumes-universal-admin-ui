# Changelog

All notable project changes will be documented here.

## [Unreleased]

### Architecture
- Added the agreed Class-based architecture contracts for reusable Components, Component Registry, Page UI Classes, Page Behaviour Classes, Page Context and Router lifecycle.
- Clarified that Pages compose DOM with native APIs and Bootstrap 5.3 Grid classes; Core will not introduce a separate Grid system.
- Recorded per-instance resource ownership and idempotent cleanup requirements.
- Deferred a foundational DomBuilder module until real Component implementation demonstrates a concrete need.
- Documented remaining open API design topics without treating them as finalized.
- Updated the architecture overview, Phase 1 checklist and repository README to use the new decisions as the implementation reference.

### Existing application work
- Demo Admin Registration and Forgot Password pages with V1–V4 visual variants.
- Shared safe DOM renderer and lifecycle-managed auth form controller for registration and password reset.
- Host Application submission events for registration and password reset; endpoint contracts remain intentionally unassumed.
- Auth page configuration for country calling codes, optional referral code, password confirmation, and variant branding.
- Class-based LoginPage, LoginController, and Host Application AuthService.
- LoginController event-listener cleanup through AbortController.
- Documentation for backend-managed authentication and class responsibilities.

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
