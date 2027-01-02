## Bug 1 – bug1_fixed.py
**Input**: `prices = [19.99, 5.50, 12.00, 0]`, `discount_rate = 0.15`  
**Expected Output**: `Discounted cart: [16.99, 4.68, 10.2, 0.0]`  
**Actual Output**: `Discounted cart: [16.99, 4.68, 10.2, 0.0]` ✅  
**Manual Tweaks**: None beyond the AI-suggested syntax fixes (added `:` to the `for` loop and closing `)` to `print()`). Added an `assert` statement to verify the output.

## Bug 2 – bug2_fixed.js
**Input**: `[50, 20, 10, 40, 30]`  
**Expected Output**: `Second largest: 40`  
**Actual Output**: `Second largest: 40` ✅  
**Manual Tweaks**: None beyond initializing `largest` and `secondLargest` to `-Infinity` and starting the loop at index `0`. Added `console.assert` for validation.

## Bug 3 – bug3_fixed.py
**Input**: `[{"name": "Alice", "grades": [88, 92, 95]}, {"name": "Bob", "grades": []}, {"name": "Charlie", "grades": [70, 80]}]`  
**Expected Output**: `{'Alice': 91.67, 'Bob': 0.0, 'Charlie': 75.0}`  
**Actual Output**: `{'Alice': 91.67, 'Bob': 0.0, 'Charlie': 75.0}` ✅  
**Manual Tweaks**: None beyond guarding the division with `if grades:`. Added an `assert` statement to verify all student entries.

## Bug 4 – bug4_fixed.c
**Input**: `values = {10, 20, 30, 40, 50}`, `length = 5`  
**Expected Output**: `Reversed array: 50 40 30 20 10 `  
**Actual Output**: `Reversed array: 50 40 30 20 10 ` ✅  
**Manual Tweaks**: None. Changed loop start from `i = size` to `i = size - 1` so there is no out-of-bounds read.

## Bug 5 – bug5_fixed.js
**Input**: `["10", "2", "100", "25", "3"]` and `"2027-01-15T00:00:00Z"`  
**Expected Output**: `Sorted: [ 2, 3, 10, 25, 100 ]` and `Formatted Date: 2027-1-15`  
**Actual Output**: `Sorted: [ 2, 3, 10, 25, 100 ]` and `Formatted Date: 2027-1-15` ✅  
**Manual Tweaks**: Used `getUTCMonth() + 1`, `getUTCDate()`, and `getUTCFullYear()` (from the AI's alternative suggestion) to ensure the UTC ISO date string produces `2027-1-15` consistently in every timezone. Added `console.assert` checks for both outputs.
