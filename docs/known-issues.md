# GitHub issue reports to create

Create one GitHub issue for each item below in the test repository's issue tracker. Replace the placeholder issue links in the final report with the actual public issue URLs after creating them. These are findings from source inspection and targeted tests; skipped regression tests document the expected behaviour that the current implementation does not satisfy.

## Issue 1 — `add(a, b)` subtracts instead of adding

**File:** `src/math/basicMathUtils.js`  
**Expected:** `add(12, 5)` returns `17`.  
**Actual from source:** The function returns `a - b`, so it returns `7`.  
**Impact:** Incorrect shopping cart and order calculations.  
**Status:** Not fixed in this test copy; regression tests are skipped and documented.

## Issue 2 — `divide(a, b)` divides the first argument by itself

**File:** `src/math/basicMathUtils.js`  
**Expected:** `divide(12, 3)` returns `4`.  
**Actual from source:** The function returns `a / a`, so it returns `1` for this input.  
**Impact:** Incorrect unit-price calculations.  
**Status:** Not fixed in this test copy; regression tests are skipped and documented.

## Issue 3 — `contains()` fails when the match is at index zero

**File:** `src/arrays/searchArrayUtils.js`  
**Expected:** `contains(['A10', 'B20'], 'A10')` returns `true`.  
**Actual from source:** It checks whether `indexOf()` is greater than zero, so it returns `false`.  
**Impact:** A product at the beginning of a list may be reported as missing.  
**Status:** Not fixed in this test copy; regression test is skipped and documented.

## Issue 4 — `groupBy()` overwrites items with the same key

**File:** `src/collections/groupCollectionUtils.js`  
**Expected:** All orders with the same status should be retained in the group.  
**Actual from source:** Each iteration assigns one object to `result[item[key]]`, replacing any previous object with that key.  
**Impact:** Order lists grouped by status lose earlier orders.  
**Status:** Not fixed in this test copy; regression test is skipped and documented.

## Issue 5 — `isEmail()` returns the inverse of the expected result

**File:** `src/validation/emailValidationUtils.js`  
**Expected:** A normal address such as `customer@example.com` should return `true`; a string without `@` should return `false`.  
**Actual from source:** The implementation returns `!str.includes('@')`, which reverses those results.  
**Impact:** Valid customer addresses are rejected and invalid strings may be accepted.  
**Status:** Not fixed in this test copy; regression tests are skipped and documented.

## Issue 6 — `sum([])` throws instead of returning a neutral total

**File:** `src/math/statisticsUtils.js`  
**Expected for the shopping-cart use case:** An empty cart total should be `0`.  
**Actual from source:** `reduce()` is called without an initial value, so an empty array throws a `TypeError`.  
**Impact:** An empty cart can cause a total-calculation error.  
**Status:** Not fixed in this test copy; regression test is skipped and documented.
