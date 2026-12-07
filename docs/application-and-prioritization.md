# Application and MoSCoW prioritization

## Chosen application

The hypothetical application is an online shopping and order management system. Customers browse products, add products to a cart, provide contact information and place orders. The application calculates line totals and order totals, validates customer information and displays order dates. An administrator can group orders by status.

The application is not implemented in this exercise. It is used only to justify which library functions are important to test.

## MoSCoW prioritization

The prioritization is based on the hypothetical application's requirements. It covers the library functions and files relevant to this scenario; it does not claim that every function in the original library was tested.

| Priority | File | Function(s) | Reason |
|---|---|---|---|
| Must have | `math/basicMathUtils.js` | `add`, `subtract`, `multiply`, `divide` | Price calculations and discounts are central to checkout. |
| Must have | `math/statisticsUtils.js` | `sum` | The cart total must be calculated. |
| Must have | `arrays/searchArrayUtils.js` | `contains` | Product lookup must correctly identify a product in a list. |
| Should have | `collections/groupCollectionUtils.js` | `groupBy` | Administrators may group orders by status. |
| Should have | `dates/formatDateUtils.js` | `formatDate` | Order dates need a readable date format. |
| Must have | `validation/emailValidationUtils.js` | `isEmail` | Customer contact information must be checked. |
| Must have | `validation/numberValidationUtils.js` | `isInteger` | Product quantities should be whole numbers. |
| Could have | `strings/caseUtils.js`, `strings/formatUtils.js` | All functions in these files | Display-name and product-label formatting is useful but not essential to checkout. |
| Could have | `arrays/sortArrayUtils.js`, `arrays/transformArrayUtils.js` | All functions in these files | Sorting and transforming product lists are useful enhancements. |
| Won't have | `logic/truthTableUtils.js` | All functions in this file | Generating truth tables has no direct requirement in this shopping scenario. |
| Won't have | `conversion/temperatureUtils.js` | All functions in this file | Temperature conversion is unrelated to the selected application. |
| Won't have | `misc/colorUtils.js` | All functions in this file | Color conversion is not needed for the selected checkout requirements. |

## Selected 10 functions

The ten most critical functions selected for unit testing are `add`, `subtract`, `multiply`, `divide`, `sum`, `contains`, `groupBy`, `formatDate`, `isEmail` and `isInteger`. The selection includes checkout calculations, product lookup, order administration, order date display and customer input validation.

## Files tested and not tested

The tests import and execute functions from these seven source files:

- `src/math/basicMathUtils.js`
- `src/math/statisticsUtils.js`
- `src/arrays/searchArrayUtils.js`
- `src/collections/groupCollectionUtils.js`
- `src/dates/formatDateUtils.js`
- `src/validation/emailValidationUtils.js`
- `src/validation/numberValidationUtils.js`

The remaining 43 source files are not included in the unit-test scope. They were excluded because their functions are not among the ten most critical functions for the selected application's core workflow, or their features were categorized as Could have or Won't have. This is a scoped test exercise, not a complete verification of the library.
