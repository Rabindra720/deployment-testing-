# Known Defects and GitHub Issue Reports

## Application Context

The selected imaginary application is a Smart Warehouse and Inventory Management System. The system relies on JavaScript utility functions for inventory calculations, product identification, shipment management, product categorization and supplier information validation.

The following defects were identified through source code inspection and targeted test development. Skipped regression tests document expected behaviour that the current implementation does not satisfy.

## Issue #1 — add(a, b) subtracts instead of adding

**File:** `src/math/basicMathUtils.js`

**Expected:** `add(12, 5)` returns `17`.

**Actual from source:** The function returns `a - b`, so it returns `7`.

**Impact:** Incorrect inventory quantities when newly received products are added to existing stock.

**Suggested fix:** Replace `a - b` with `a + b`.

**Status:** Open — original implementation unchanged; regression tests are skipped and documented.

**GitHub issue:** https://github.com/Rabindra720/deployment-testing-/issues/1

## Issue #2 — divide(a, b) divides the first argument by itself

**File:** `src/math/basicMathUtils.js`

**Expected:** `divide(12, 3)` returns `4`.

**Actual from source:** The function returns `a / a`, so it returns `1` for this input.

**Impact:** Incorrect average unit cost calculations, which may result in inaccurate inventory valuation.

**Suggested fix:** Replace `a / a` with `a / b`.

**Status:** Open — original implementation unchanged; regression tests are skipped and documented.

**GitHub issue:** https://github.com/Rabindra720/deployment-testing-/issues/2

## Issue #3 — contains() fails when the match is at index zero

**File:** `src/arrays/searchArrayUtils.js`

**Expected:** `contains(['A10', 'B20'], 'A10')` returns `true`.

**Actual from source:** The function checks whether `indexOf()` is greater than zero, so it returns `false` when the matching element is at index zero.

**Impact:** A product located at the beginning of an inventory list may incorrectly be reported as missing.

**Suggested fix:** Change the comparison from `> 0` to `>= 0`.

**Status:** Open — original implementation unchanged; regression test is skipped and documented.

**GitHub issue:** https://github.com/Rabindra720/deployment-testing-/issues/3

## Issue #4 — groupBy() overwrites items with the same key

**File:** `src/collections/groupCollectionUtils.js`

**Expected:** All shipments with the same status should be retained in the corresponding group.

**Actual from source:** Each iteration assigns one object to `result[item[key]]`, replacing any previous object with the same key.

**Impact:** Grouping shipment records by status or inventory products by category may result in missing records.

**Suggested fix:** Store items in arrays for each group instead of overwriting existing objects.

**Status:** Open — original implementation unchanged; regression test is skipped and documented.

**GitHub issue:** https://github.com/Rabindra720/deployment-testing-/issues/4

## Issue #5 — isEmail() returns the inverse of the expected result

**File:** `src/validation/emailValidationUtils.js`

**Expected:** A normal email address such as `supplier@example.com` should return `true`, while a string without `@` should return `false`.

**Actual from source:** The implementation returns `!str.includes('@')`, which reverses the expected results.

**Impact:** Valid supplier email addresses may be rejected, while invalid addresses may be accepted.

**Suggested fix:** Correct the inverted condition and consider more comprehensive email validation.

**Status:** Open — original implementation unchanged; regression tests are skipped and documented.

**GitHub issue:** https://github.com/Rabindra720/deployment-testing-/issues/5

## Issue #6 — partition() places failing elements in the passing group

**File:** `src/collections/groupCollectionUtils.js`

**Expected:** Elements satisfying the condition should be placed in the passing group, while elements not satisfying the condition should be placed in the failing group.

**Actual from source:** Both branches append elements to the `pass` array, leaving the `fail` array empty.

**Impact:** The warehouse system may incorrectly classify products when separating low-stock products from products with sufficient stock.

**Suggested fix:** Append elements that do not satisfy the condition to the `fail` array instead of the `pass` array.

**Status:** Open — original implementation unchanged. The defect was identified through source code inspection and is outside the ten selected unit-tested functions.

**GitHub issue:** https://github.com/Rabindra720/deployment-testing-/issues/6

## Issue #7 — sum() throws an error when the input array is empty

**File:** `src/math/statisticsUtils.js`

**Expected:** `sum([])` returns `0` according to the requirements of the warehouse management application.

**Actual from source:** The `reduce()` method is called without an initial accumulator value, causing a TypeError when an empty array is provided.

**Impact:** Calculating the total stock quantity or inventory value of an empty warehouse inventory may cause an application error.

**Suggested fix:** Provide an initial accumulator value of zero to the `reduce()` method.

**Status:** Open — original implementation unchanged; regression test is skipped and documented.

**GitHub issue:** https://github.com/Rabindra720/deployment-testing-/issues/7

## Summary of Identified Defects

| Issue | Function | Identification method | Status |
|---|---|---|---|
| #1 | `add()` | Source inspection and regression test development | Open |
| #2 | `divide()` | Source inspection and regression test development | Open |
| #3 | `contains()` | Source inspection and regression test development | Open |
| #4 | `groupBy()` | Source inspection and regression test development | Open |
| #5 | `isEmail()` | Source inspection and regression test development | Open |
| #6 | `partition()` | Source code inspection | Open |
| #7 | `sum()` | Source inspection and regression test development | Open |

## Testing Limitations

Seven defects are documented in this project. Six defects relate to the selected unit-tested functions, while one additional defect was identified through source code inspection.

The original library implementation remains unchanged to preserve the provided source code for evaluation.

Regression tests associated with known defects are deliberately skipped. Skipped tests are not counted as passed tests and do not contribute to execution coverage.

The expected behaviour of `sum()` for an empty array is an application-specific requirement of the Smart Warehouse and Inventory Management System.

A successful GitHub Actions workflow does not mean that the library is free of defects. The reported defects should be resolved and the skipped regression tests should be enabled and executed before the affected functionality is considered ready for production.

## GitHub Issue Tracker

https://github.com/Rabindra720/deployment-testing-/issues
