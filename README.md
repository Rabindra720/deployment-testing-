# AT00CK37-3004 utility library — selected unit tests

[![Unit tests and coverage](https://github.com/OWNER/REPOSITORY/actions/workflows/tests.yml/badge.svg)](https://github.com/OWNER/REPOSITORY/actions/workflows/tests.yml)
[![Coverage Status](https://coveralls.io/repos/github/OWNER/REPOSITORY/badge.svg?branch=main)](https://coveralls.io/github/OWNER/REPOSITORY?branch=main)

This repository contains a focused unit-test suite for the public JavaScript utility library [AT00CK37-3004](https://github.com/petri-rantanen/AT00CK37-3004). The hypothetical application used to prioritize functions is an online shopping and order management system.

## Requirements

- Node.js 24 or a compatible recent Node.js release
- npm

## Install and run locally

```bash
npm ci
npm test
npm run coverage
```

The coverage command writes an LCOV report to `coverage/lcov.info`. The `coverage/` directory is generated and ignored by Git.

## Test scope

Ten functions are selected: `add`, `subtract`, `multiply`, `divide`, `sum`, `contains`, `groupBy`, `formatDate`, `isEmail` and `isInteger`. See [the application and MoSCoW prioritization](docs/application-and-prioritization.md).

Some regression tests are deliberately marked as skipped because the current library source contains defects in the documented behaviour. Each skipped test includes the reason, and corresponding issue reports are described in [known issues](docs/known-issues.md). Skipped tests do not count as passed tests and do not contribute execution coverage.

## GitHub Actions and Coveralls

The workflow runs on pushes to `main` or `master`. It installs dependencies with `npm install`, runs Mocha through c8, and uploads `coverage/lcov.info` using the official Coveralls GitHub Action. The workflow uses GitHub's built-in `GITHUB_TOKEN`; no secret token is committed to this repository.

After creating your own public repository, replace `OWNER/REPOSITORY` in the two badge URLs above with your GitHub username and repository name. Enable the repository in Coveralls and check that the workflow's upload step succeeds.

## Important

This repository is a test harness and contains a copy of the original `src/` files. The original upstream repository is not modified. The source copy should remain unchanged while testing unless any fixes are intentionally documented as part of a separate experiment.
