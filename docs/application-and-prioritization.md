# Application and MoSCoW Prioritization

## 1. Selected Application

The selected imaginary application is a Smart Warehouse and Inventory Management System.

The application is intended to help warehouse employees manage inventory, calculate stock quantities and values, search for products, organize inventory records, track shipments and validate supplier information.

Incorrect calculations or data validation could result in inaccurate inventory records, financial losses and operational problems. Therefore, functions supporting these operations are given higher testing priority.

The application itself is not implemented in this exercise. It provides the business context for selecting and testing utility functions from the provided JavaScript library.

## 2. Application Requirements

The main requirements of the proposed application are:

- Manage incoming and outgoing stock.
- Calculate inventory quantities and values.
- Calculate average unit costs.
- Search for existing product identifiers.
- Organize products into categories.
- Display shipment and delivery dates.
- Validate supplier email addresses.
- Validate whole-number stock quantities.
- Identify products with insufficient stock.

## 3. MoSCoW Prioritization Method

The MoSCoW method is used to classify source files according to their importance to the proposed application.

- Must Have (M): Essential functionality required for core warehouse operations.
- Should Have (S): Important functionality that improves warehouse operations.
- Could Have (C): Additional functionality that provides convenience.
- Won't Have (W): Functionality outside the current application scope.

The prioritization considers business relevance, potential consequences of software defects and the limited testing scope of the exercise.

## 4. File-Level Prioritization

All 46 JavaScript source files under the src directory are considered in the following prioritization.

### 4.1 Array Utilities

| Source file | Priority | Justification | Selected for testing |
|---|---|---|---|
| arrays/basicArrayUtils.js | S | Supports general inventory list operations. | No |
| arrays/filterArrayUtils.js | S | Useful for filtering inventory records. | No |
| arrays/searchArrayUtils.js | M | Essential for locating existing products. | Yes |
| arrays/sortArrayUtils.js | C | Allows inventory records to be sorted for convenience. | No |
| arrays/transformArrayUtils.js | C | Supports additional inventory data transformations. | No |

### 4.2 Collection Utilities

| Source file | Priority | Justification | Selected for testing |
|---|---|---|---|
| collections/arrayCollectionUtils.js | S | Supports additional collection operations on inventory records. | No |
| collections/frequencyCollectionUtils.js | C | Useful for analysing product occurrence frequencies. | No |
| collections/groupCollectionUtils.js | M | Supports product categorization and shipment grouping. | Yes |
| collections/mapCollectionUtils.js | C | Provides additional data mapping operations. | No |
| collections/setCollectionUtils.js | S | Useful for comparing inventory collections and handling unique values. | No |

### 4.3 Conversion Utilities

| Source file | Priority | Justification | Selected for testing |
|---|---|---|---|
| conversion/numberConversionUtils.js | S | Useful for converting numerical inventory inputs. | No |
| conversion/stringConversionUtils.js | C | Supports additional text and data conversion. | No |
| conversion/temperatureUtils.js | W | Temperature-controlled storage is outside the current scope. | No |
| conversion/timeConversionUtils.js | C | Could support additional delivery time calculations. | No |

### 4.4 Date Utilities

| Source file | Priority | Justification | Selected for testing |
|---|---|---|---|
| dates/addDateUtils.js | S | Useful for calculating expected delivery dates. | No |
| dates/basicDateUtils.js | S | Supports general shipment date operations. | No |
| dates/compareDateUtils.js | S | Useful for comparing shipment and delivery dates. | No |
| dates/formatDateUtils.js | S | Provides consistent date formatting for shipment records. | Yes |

### 4.5 Logic Utilities

| Source file | Priority | Justification | Selected for testing |
|---|---|---|---|
| logic/booleanUtils.js | C | Provides supporting Boolean operations. | No |
| logic/comparisonUtils.js | S | Useful for comparing inventory values. | No |
| logic/guardUtils.js | S | Could improve defensive input handling. | No |
| logic/rangeUtils.js | S | Useful for checking acceptable stock quantity ranges. | No |
| logic/truthTableUtils.js | W | Truth table generation is unnecessary for the proposed application. | No |

### 4.6 Mathematical Utilities

| Source file | Priority | Justification | Selected for testing |
|---|---|---|---|
| math/advancedMathUtils.js | W | Advanced mathematical operations are outside the current requirements. | No |
| math/basicMathUtils.js | M | Essential for stock calculations, inventory values and unit costs. | Yes |
| math/numberUtils.js | C | Provides supplementary numerical operations. | No |
| math/roundingUtils.js | S | Useful for rounding inventory prices and financial values. | No |
| math/statisticsUtils.js | M | Required for calculating total inventory quantities and values. | Yes |

### 4.7 Miscellaneous Utilities

| Source file | Priority | Justification | Selected for testing |
|---|---|---|---|
| misc/colorUtils.js | W | Colour conversion is outside the core warehouse requirements. | No |
| misc/fileUtils.js | C | Could support future file-related inventory features. | No |
| misc/formatUtils.js | C | Provides additional formatting capabilities. | No |
| misc/idUtils.js | S | Useful for supporting record identification. | No |
| misc/urlUtils.js | W | URL manipulation is not required for the selected warehouse operations. | No |

### 4.8 Object Utilities

| Source file | Priority | Justification | Selected for testing |
|---|---|---|---|
| objects/basicObjectUtils.js | S | Supports general operations on inventory objects. | No |
| objects/compareObjectUtils.js | S | Useful for comparing inventory records. | No |
| objects/mergeObjectUtils.js | S | Could support combining product and inventory information. | No |
| objects/pathObjectUtils.js | C | Useful for accessing nested inventory information. | No |
| objects/transformObjectUtils.js | C | Supports additional object data transformations. | No |

### 4.9 String Utilities

| Source file | Priority | Justification | Selected for testing |
|---|---|---|---|
| strings/caseUtils.js | C | Useful for standardizing product names and labels. | No |
| strings/formatUtils.js | C | Improves the presentation of text information. | No |
| strings/searchUtils.js | S | Useful for searching product names and descriptions. | No |
| strings/splitUtils.js | C | Provides supplementary text-processing operations. | No |
| strings/trimUtils.js | S | Useful for removing unnecessary whitespace from user inputs. | No |

### 4.10 Validation Utilities

| Source file | Priority | Justification | Selected for testing |
|---|---|---|---|
| validation/emailValidationUtils.js | M | Essential for validating supplier email addresses. | Yes |
| validation/numberValidationUtils.js | M | Essential for validating whole-number stock quantities. | Yes |
| validation/passwordValidationUtils.js | W | Authentication is outside the selected application scope. | No |
| validation/stringValidationUtils.js | S | Useful for validating product names and descriptions. | No |

## 5. Prioritization Summary

| MoSCoW priority | Number of source files |
|---|---:|
| Must Have | 6 |
| Should Have | 19 |
| Could Have | 15 |
| Won't Have | 6 |
| Total | 46 |

Six Must Have files and one Should Have file were selected for targeted unit testing.

The date formatting utility was selected from the Should Have category because consistent shipment and delivery date presentation is important for warehouse employees.

## 6. Selected Functions for Unit Testing

| Function | Source file | Priority | Application purpose |
|---|---|---|---|
| add() | math/basicMathUtils.js | M | Increase stock quantities. |
| subtract() | math/basicMathUtils.js | M | Deduct dispatched stock. |
| multiply() | math/basicMathUtils.js | M | Calculate inventory values. |
| divide() | math/basicMathUtils.js | M | Calculate average unit costs. |
| sum() | math/statisticsUtils.js | M | Calculate total stock quantities. |
| contains() | arrays/searchArrayUtils.js | M | Check whether a product exists. |
| groupBy() | collections/groupCollectionUtils.js | M | Group products or shipments. |
| formatDate() | dates/formatDateUtils.js | S | Format shipment dates. |
| isEmail() | validation/emailValidationUtils.js | M | Validate supplier email addresses. |
| isInteger() | validation/numberValidationUtils.js | M | Validate whole-number stock quantities. |

## 7. Testing Scope

The ten selected functions are tested in:

tests/critical-functions.test.js

The test suite contains 38 test cases covering normal inputs, boundary conditions, edge cases and expected behaviour associated with known defects.

The seven source files included in the targeted testing scope are:

- src/math/basicMathUtils.js
- src/math/statisticsUtils.js
- src/arrays/searchArrayUtils.js
- src/collections/groupCollectionUtils.js
- src/dates/formatDateUtils.js
- src/validation/emailValidationUtils.js
- src/validation/numberValidationUtils.js

The remaining 39 source files are outside the targeted unit-testing scope.

Selection of a source file does not mean that every function within that file has been tested. Testing focuses specifically on the ten selected functions.

The partition() function was additionally inspected and a defect was reported through GitHub Issue #6. However, it is not included in the ten selected unit-tested functions.

## 8. Justification of Testing Priorities

Mathematical calculations and input validation were given high priority because incorrect results could directly affect warehouse inventory records and operational decisions.

Product searching and grouping were also prioritized because warehouse employees need reliable access to product and shipment information.

Other useful functions were assigned lower priorities because the exercise focuses on a limited number of functions rather than comprehensive testing of the entire library.

The prioritization reflects the requirements of the selected imaginary application. Different applications may require different priorities for the same library.

## 9. Limitations of the Selected Approach

The selected testing approach does not provide complete verification of the original library.

Some functions within the selected source files remain untested. Additionally, regression tests associated with known defects are deliberately skipped.

Consequently, the testing results and code coverage measurements cannot be used to guarantee the correctness or production readiness of the entire library.

Additional testing and resolution of identified defects would be required before adopting the library in a real warehouse management system.
