## Bug 1 – bug1_syntax.py
**Intended Behavior**: Apply a percentage discount to every positive price in a list, set non-positive prices to `0.0`, round results to 2 decimal places, and print the discounted list.  
**Issue Type**: Syntax error.  
**Notes**: Missing colon `:` at the end of the `for` loop header and missing closing parenthesis `)` on the final `print()` statement.

## Bug 2 – bug2_logic.js
**Intended Behavior**: Return the second largest unique number from an array of numbers (or `null` if fewer than two elements exist).  
**Issue Type**: Logical error.  
**Notes**: Both `largest` and `secondLargest` are initialized to `numbers[0]`. When the largest value is at index `0` (as in `[50, 20, 10, 40, 30]`), `secondLargest` stays stuck at `50` and never updates to `40`.

## Bug 3 – bug3_runtime.py
**Intended Behavior**: Compute and return a dictionary mapping each student's name to their average grade rounded to 2 decimal places.  
**Issue Type**: Runtime exception (`ZeroDivisionError`).  
**Notes**: When a student has an empty `grades` list (e.g., Bob), `total / len(grades)` divides by zero and crashes the program at runtime.

## Bug 4 – bug4_off_by_one.c
**Intended Behavior**: Print the elements of an integer array in reverse order (`50 40 30 20 10`).  
**Issue Type**: Off-by-one / loop logic error.  
**Notes**: The loop initializes `i = size` instead of `i = size - 1`, causing an out-of-bounds read at `arr[5]` (undefined behavior / garbage value) on the first iteration.

## Bug 5 – bug5_datatype_lib.js
**Intended Behavior**: Sort an array of numeric strings in ascending numerical order (`[2, 3, 10, 25, 100]`) and format an ISO date string as `YYYY-M-D` (e.g., `2027-1-15`).  
**Issue Type**: Misuse of data types / standard library methods.  
**Notes**: `Array.prototype.sort()` sorts elements lexicographically as strings by default unless given a comparator `(a, b) => a - b` (producing `[10, 100, 2, 25, 3]`). Additionally, `Date.prototype.getMonth()` is zero-indexed (`0`–`11`), so January prints as `0` instead of `1`.
