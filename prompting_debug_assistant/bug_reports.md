# Structured Bug Reports

## Bug Report – bug1_syntax.py
- **File Name**: `bug_snippets/bug1_syntax.py` → `bug_fixes/bug1_fixed.py`
- **Summary**: Syntax errors prevented the script from parsing and executing.
- **Root Cause**: Missing colon (`:`) at the end of the `for` loop header (`for price in prices`) and missing closing parenthesis (`)`) on the final `print()` statement.
- **Resolution**:
  - *AI Suggestion*: Added the trailing colon `:` to `for price in prices:` and the closing parenthesis `)` to `print("Discounted cart:", calculate_discount(cart, 0.15))`.
  - *Manual Edits*: Added an `assert` statement to automatically verify the discounted output (`[16.99, 4.68, 10.2, 0.0]`).
  - *Before*:
    ```python
    for price in prices
        ...
    print("Discounted cart:", calculate_discount(cart, 0.15)
    ```
  - *After*:
    ```python
    for price in prices:
        ...
    result = calculate_discount(cart, 0.15)
    print("Discounted cart:", result)
    assert result == [16.99, 4.68, 10.2, 0.0], f"Unexpected result: {result}"
    ```
- **Lesson Learned**: Always run a quick syntax check or rely on editor linting (like flake8/pylint) to catch missing delimiters immediately before testing logic.

---

## Bug Report – bug2_logic.js
- **File Name**: `bug_snippets/bug2_logic.js` → `bug_fixes/bug2_fixed.js`
- **Summary**: Logical error caused the function to return the largest value instead of the second largest when the maximum element was at index `0`.
- **Root Cause**: Both `largest` and `secondLargest` were initialized to `numbers[0]`. For `[50, 20, 10, 40, 30]`, `secondLargest` remained stuck at `50` and never updated to `40`.
- **Resolution**:
  - *AI Suggestion*: Initialized both `largest` and `secondLargest` to `-Infinity` and iterated starting from index `0`, returning `null` if `secondLargest === -Infinity`.
  - *Manual Edits*: Added `console.assert(result === 40, ...)` to validate the expected output.
  - *Before*:
    ```javascript
    let largest = numbers[0];
    let secondLargest = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
    ```
  - *After*:
    ```javascript
    let largest = -Infinity;
    let secondLargest = -Infinity;
    for (let i = 0; i < numbers.length; i++) {
    ```
- **Lesson Learned**: Never initialize tracking variables solely to the first element when comparing distinct ranks; use sentinel values like `-Infinity` and test arrays where the maximum appears first.

---

## Bug Report – bug3_runtime.py
- **File Name**: `bug_snippets/bug3_runtime.py` → `bug_fixes/bug3_fixed.py`
- **Summary**: Runtime `ZeroDivisionError` crashed the program when a student had no grades.
- **Root Cause**: Evaluating `total / len(grades)` on an empty list (`grades = []` for Bob) attempted division by zero.
- **Resolution**:
  - *AI Suggestion*: Guarded the calculation with `if grades:` and assigned `0.0` when a student's grade list is empty.
  - *Manual Edits*: Added an `assert` statement verifying `{"Alice": 91.67, "Bob": 0.0, "Charlie": 75.0}`.
  - *Before*:
    ```python
    total = sum(grades)
    averages[name] = round(total / len(grades), 2)
    ```
  - *After*:
    ```python
    if grades:
        total = sum(grades)
        averages[name] = round(total / len(grades), 2)
    else:
        averages[name] = 0.0
    ```
- **Lesson Learned**: Always guard division operations against empty collections or zero denominators before computing averages.

---

## Bug Report – bug4_off_by_one.c
- **File Name**: `bug_snippets/bug4_off_by_one.c` → `bug_fixes/bug4_fixed.c`
- **Summary**: Off-by-one loop error caused an out-of-bounds array read on the first iteration.
- **Root Cause**: C arrays are zero-indexed (valid indices `0` to `size - 1`), but the loop started at `i = size`, reading `arr[5]` (undefined behavior / garbage value).
- **Resolution**:
  - *AI Suggestion*: Changed the loop initializer from `int i = size` to `int i = size - 1`.
  - *Manual Edits*: None required.
  - *Before*:
    ```c
    for (int i = size; i >= 0; i--) {
    ```
  - *After*:
    ```c
    for (int i = size - 1; i >= 0; i--) {
    ```
- **Lesson Learned**: Double-check loop boundaries in zero-indexed languages—especially when iterating backward—to prevent out-of-bounds memory access.

---

## Bug Report – bug5_datatype_lib.js
- **File Name**: `bug_snippets/bug5_datatype_lib.js` → `bug_fixes/bug5_fixed.js`
- **Summary**: Misuse of standard library methods caused numbers to sort alphabetically and months to display off by one.
- **Root Cause**:
  1. `Array.prototype.sort()` sorts lexicographically as strings by default without a comparator callback.
  2. `Date.prototype.getMonth()` is zero-indexed (`0`–`11`), so January returned `0` instead of `1`.
- **Resolution**:
  - *AI Suggestion*: Passed numeric comparator `(a, b) => a - b` to `cleaned.sort()` and added `1` to `getMonth()`.
  - *Manual Edits*: Switched to `getUTCMonth() + 1`, `getUTCDate()`, and `getUTCFullYear()` (from the AI's alternative recommendation) to prevent timezone shifts on UTC ISO strings, and added `console.assert` checks for both outputs.
  - *Before*:
    ```javascript
    cleaned.sort();
    const month = date.getMonth();
    const day = date.getDate();
    const year = date.getFullYear();
    ```
  - *After*:
    ```javascript
    cleaned.sort((a, b) => a - b);
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();
    const year = date.getUTCFullYear();
    ```
- **Lesson Learned**: Always verify standard library default behaviors (like string sorting and zero-indexed months) and account for UTC vs. local time when parsing ISO date strings.
