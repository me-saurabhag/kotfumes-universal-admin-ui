# Rewrite Validation

The rewrite branch is verified with the repository's existing Rewrite Branch Checks workflow.

The workflow runs:

1. Node.js setup.
2. Dependency installation with the repository's workspace-compatible npm flags.
3. `npm run check`, which runs the configured build and unit-test checks.

Local developer commands:

```bash
npm install --legacy-peer-deps --no-audit --no-fund --package-lock=false
npm run check
npm run test:e2e
```

Browser end-to-end tests should also be run before merging changes that alter navigation, authentication, or page lifecycle behaviour.
