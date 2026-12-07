# Smart Warehouse and Inventory Management System – Automated Unit Testing

[![Unit tests and coverage](https://github.com/Rabindra720/deployment-testing-/actions/workflows/tests.yml/badge.svg)](https://github.com/Rabindra720/deployment-testing-/actions/workflows/tests.yml)
[![Coverage Status](https://coveralls.io/repos/github/Rabindra720/deployment-testing-/badge.svg?branch=main)](https://coveralls.io/github/Rabindra720/deployment-testing-?branch=main)

## Project Overview

This repository contains automated unit tests for the public JavaScript utility library [AT00CK37-3004](https://github.com/petri-rantanen/AT00CK37-3004).

The selected imaginary application is a Smart Warehouse and Inventory Management System. The application is intended to support warehouse operations by managing stock quantities, calculating inventory values, organizing products, tracking delivery dates and validating supplier information.

The objective of this project is to evaluate the reliability of selected utility functions through automated unit testing, identify software defects and assess their suitability for production use.

## Application Functionality

The proposed warehouse management system supports:

- Inventory and stock quantity management
- Inventory value and unit cost calculations
- Product identification and searching
- Product categorization
- Delivery and shipment date formatting
- Supplier email validation
- Stock quantity validation
- Low-stock monitoring

## MoSCoW Prioritization

The MoSCoW method is used to prioritize utility functions according to their importance to warehouse operations.

- **Must Have:** Essential functions required for reliable warehouse operations.
- **Should Have:** Important functions that improve system functionality.
- **Could Have:** Additional functions that provide convenience.
- **Won't Have:** Functions that are outside the current application scope.

Detailed prioritization is available in [Application and MoSCoW Prioritization](docs/application-and-prioritization.md).

## Selected Functions for Unit Testing

| Function | Application purpose | MoSCoW priority |
|---|---|---|
| `add()` | Increase inventory quantities when products are received | Must Have |
| `subtract()` | Reduce inventory quantities when products are dispatched | Must Have |
| `multiply()` | Calculate total inventory value | Must Have |
| `divide()` | Calculate average cost per product unit | Must Have |
| `sum()` | Calculate total inventory quantities or values | Must Have |
| `contains()` | Check whether a product identifier exists | Must Have |
| `groupBy()` | Organize products into categories | Must Have |
| `formatDate()` | Format delivery and shipment dates | Should Have |
| `isEmail()` | Validate supplier email addresses | Must Have |
| `isInteger()` | Validate whole-number stock quantities | Must Have |

## Technologies and Tools

| Technology | Purpose |
|---|---|
| JavaScript | Programming language of the utility library |
| Node.js | JavaScript runtime environment |
| Mocha | Unit testing framework |
| Node.js Assert | Verification of expected test results |
| c8 | Code coverage measurement |
| Git | Version control |
| GitHub | Source code hosting and issue tracking |
| GitHub Actions | Automated testing and continuous integration |
| Coveralls | Code coverage reporting and monitoring |

## Installation and Local Testing

### Requirements

- Node.js 24 or a compatible recent Node.js release
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/Rabindra720/deployment-testing-.git
cd deployment-testing-
```

### Install dependencies

```bash
npm ci
```

### Run unit tests

```bash
npm test
```

### Generate code coverage

```bash
npm run coverage
```

The coverage command generates an LCOV report at `coverage/lcov.info`. The generated coverage directory is excluded from version control.

## Unit Testing Approach

Ten utility functions were selected based on their importance to the proposed warehouse management application.

The testing approach includes:

- Normal input testing
- Boundary and edge-case testing
- Verification of expected outputs
- Source code inspection
- Regression test development for identified defects

Known defects are documented through GitHub Issues. Regression tests associated with unresolved defects are deliberately skipped to preserve the original implementation while allowing the remaining tests to execute.

## Automated Testing and Continuous Integration

GitHub Actions is used to automate unit testing and coverage generation when changes are pushed to the main or master branch.

The workflow configuration is available in [tests.yml](.github/workflows/tests.yml).

The workflow performs the following operations:

1. Checks out the repository.
2. Configures Node.js 24.
3. Installs project dependencies.
4. Executes unit tests using Mocha.
5. Generates code coverage using c8.
6. Uploads the coverage report to Coveralls.

[View GitHub Actions results](https://github.com/Rabindra720/deployment-testing-/actions)

## Code Coverage

Coveralls is integrated into the GitHub Actions workflow to monitor code coverage.

Code coverage provides information about which parts of the utility library are executed during automated testing. It helps identify untested code and areas that may require additional testing.

The coverage results are automatically updated through the continuous integration workflow.

[View Coveralls coverage report](https://coveralls.io/github/Rabindra720/deployment-testing-?branch=main)

## Bug Identification and Reporting

Software defects identified during source inspection and test development are documented using GitHub Issues.

| Issue | Function | Description |
|---|---|---|
| [#1](https://github.com/Rabindra720/deployment-testing-/issues/1) | `add()` | Performs subtraction instead of addition |
| [#2](https://github.com/Rabindra720/deployment-testing-/issues/2) | `divide()` | Uses an incorrect operand |
| [#3](https://github.com/Rabindra720/deployment-testing-/issues/3) | `contains()` | Fails when a matching element is at index zero |
| [#4](https://github.com/Rabindra720/deployment-testing-/issues/4) | `groupBy()` | Overwrites objects with duplicate keys |
| [#5](https://github.com/Rabindra720/deployment-testing-/issues/5) | `isEmail()` | Returns incorrect validation results |
| [#6](https://github.com/Rabindra720/deployment-testing-/issues/6) | `partition()` | Places failing elements in the passing group |
| [#7](https://github.com/Rabindra720/deployment-testing-/issues/7) | `sum()` | Throws a TypeError when the input array is empty |

Seven defects are documented in this project. Six defects relate to the selected unit-tested functions, while the `partition()` defect was identified through additional source code inspection.

The expected behaviour of `sum()` for an empty array is based on the requirements of the warehouse management application, where an empty inventory should have a total quantity of zero.

The original library implementation remains unchanged. Regression tests associated with known defects are deliberately skipped and documented.

Additional information, including expected behaviour, actual behaviour, application impacts and suggested fixes, is available in [Known Issues](docs/known-issues.md).

[View all GitHub issues](https://github.com/Rabindra720/deployment-testing-/issues)

## Testing Limitations

- Only ten selected utility functions are included in the targeted unit-testing scope.
- The complete JavaScript utility library has not been comprehensively tested.
- Skipped regression tests are not considered passed tests.
- Skipped tests do not contribute to execution coverage.
- The original implementation contains unresolved defects.
- High code coverage does not guarantee that the software is free of defects.
- Integration, performance, security and end-to-end testing are outside the current project scope.

## Production Readiness

A successful GitHub Actions workflow demonstrates that the enabled automated tests execute successfully and that the coverage reporting process works.

However, successful workflow execution does not guarantee that the original utility library is ready for production use.

The identified defects affect important warehouse operations, including inventory calculations, product identification, shipment grouping and supplier information validation.

Before the affected functionality can be considered production-ready, the reported defects should be resolved, skipped regression tests should be enabled, and additional testing should be performed.

## Project Scope

This repository is a testing project rather than a fully implemented warehouse management application. The imaginary application provides the context for selecting and prioritizing utility functions.

The original utility library is preserved for testing and evaluation purposes.

## Documentation

- [Application and MoSCoW Prioritization](docs/application-and-prioritization.md)
- [Known Defects and GitHub Issue Reports](docs/known-issues.md)
- [GitHub Actions Workflow](.github/workflows/tests.yml)
- [GitHub Issue Tracker](https://github.com/Rabindra720/deployment-testing-/issues)
- [Coveralls Coverage Report](https://coveralls.io/github/Rabindra720/deployment-testing-?branch=main)

## Original Library

The original JavaScript utility library used in this assignment is available at:

[AT00CK37-3004 JavaScript Utility Library](https://github.com/petri-rantanen/AT00CK37-3004)
