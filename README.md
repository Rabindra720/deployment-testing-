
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

| Function | Application purpose |
|---|---|
| `add()` | Increase inventory quantities when products are received |
| `subtract()` | Reduce inventory quantities when products are dispatched |
| `multiply()` | Calculate total inventory value |
| `divide()` | Calculate average cost per product unit |
| `sum()` | Calculate total inventory quantities or values |
| `contains()` | Check whether a product identifier exists |
| `groupBy()` | Organize products into categories |
| `formatDate()` | Format delivery and shipment dates |
| `isEmail()` | Validate supplier email addresses |
| `isInteger()` | Validate whole-number stock quantities |

## Technologies and Tools

- JavaScript
- Node.js
- Mocha
- Node.js Assert
- c8
- Git and GitHub
- GitHub Actions
- Coveralls

## Installation and Local Testing

### Requirements

- Node.js 24 or a compatible recent Node.js release
- npm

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

## Automated Testing and Continuous Integration

GitHub Actions is used to automate unit testing and coverage generation when changes are pushed to the main or master branch.

The workflow performs the following operations:

1. Checks out the repository.
2. Configures Node.js 24.
3. Installs project dependencies.
4. Executes unit tests using Mocha.
5. Generates code coverage using c8.
6. Uploads the coverage report to Coveralls.

## Code Coverage

Coveralls is integrated into the GitHub Actions workflow to monitor code coverage.

[View GitHub Actions results](https://github.com/Rabindra720/deployment-testing-/actions)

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

Some regression tests are deliberately skipped because the original library contains known defects. Skipped tests are not considered passed tests and do not contribute execution coverage.

The `partition()` defect was identified through source inspection and is outside the ten selected unit-tested functions.

Additional details are available in [Known Issues](docs/known-issues.md).

## Project Scope

This repository is a testing project rather than a fully implemented warehouse management application. The imaginary application provides the context for selecting and prioritizing utility functions.

The original utility library is preserved for testing purposes.

## Original Library

[AT00CK37-3004 JavaScript Utility Library](https://github.com/petri-rantanen/AT00CK37-3004)