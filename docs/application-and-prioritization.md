# Application and MoSCoW Prioritization

## Chosen Application

The selected imaginary application is a Smart Warehouse and Inventory Management System. The system assists warehouse employees in managing inventory quantities, calculating inventory values, searching product records, organizing products into categories, tracking delivery dates and validating supplier information.

The application is not implemented in this exercise. It provides a practical context for prioritizing and testing JavaScript utility functions.

## MoSCoW Prioritization

| Priority | Source file | Functions | Justification |
|---|---|---|---|
| Must Have | `math/basicMathUtils.js` | `add`, `subtract`, `multiply`, `divide` | Accurate stock quantities and inventory cost calculations are essential. |
| Must Have | `math/statisticsUtils.js` | `sum` | Calculates total stock quantities and inventory values. |
| Must Have | `arrays/searchArrayUtils.js` | `contains` | Identifies existing products in inventory records. |
| Must Have | `collections/groupCollectionUtils.js` | `groupBy` | Organizes products into inventory categories. |
| Must Have | `validation/emailValidationUtils.js` | `isEmail` | Validates supplier contact information. |
| Must Have | `validation/numberValidationUtils.js` | `isInteger` | Checks whether stock quantities are whole numbers. |
| Should Have | `dates/formatDateUtils.js` | `formatDate` | Displays delivery and shipment dates consistently. |
| Should Have | `collections/groupCollectionUtils.js` | `partition` | Separates low-stock products from products with sufficient stock. |
| Could Have | `strings/caseUtils.js`, `strings/formatUtils.js` | All functions | Improves the presentation of product names and labels. |
| Could Have | `arrays/sortArrayUtils.js`, `arrays/transformArrayUtils.js` | All functions | Supports additional inventory sorting and data transformation. |
| Won't Have | `logic/truthTableUtils.js` | All functions | Truth table generation is outside the warehouse requirements. |
| Won't Have | `conversion/temperatureUtils.js` | All functions | Temperature-controlled storage is outside the current application scope. |
| Won't Have | `misc/colorUtils.js` | All functions | Color conversion is unnecessary for core warehouse operations. |

## Selected Ten Functions

The following ten functions are selected for automated unit testing:

1. `add`
2. `subtract`
3. `multiply`
4. `divide`
5. `sum`
6. `contains`
7. `groupBy`
8. `formatDate`
9. `isEmail`
10. `isInteger`

The selection focuses on inventory calculations, product identification, inventory organization, date formatting and input validation.

## Files Included in Unit Testing

- `src/math/basicMathUtils.js`
- `src/math/statisticsUtils.js`
- `src/arrays/searchArrayUtils.js`
- `src/collections/groupCollectionUtils.js`
- `src/dates/formatDateUtils.js`
- `src/validation/emailValidationUtils.js`
- `src/validation/numberValidationUtils.js`

## Files Excluded from Unit Testing

The remaining 43 source files are outside the selected unit-testing scope. Their functions were not selected because they have lower relevance to the core warehouse operations or are outside the current application requirements.

The `partition()` function was inspected and a defect was reported, but it is not included in the ten selected unit-tested functions.

This exercise provides focused testing rather than complete verification of the original utility library.