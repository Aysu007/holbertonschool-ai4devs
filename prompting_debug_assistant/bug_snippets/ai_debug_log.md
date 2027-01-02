## Bug 1 – bug1_syntax.py
**AI Diagnosis**: Python raises a `SyntaxError` in two places: the `for` loop header (`for price in prices`) is missing its trailing colon `:`, and the final `print("Discounted cart:", calculate_discount(cart, 0.15)` call is missing its closing parenthesis `)`.  
**Suggested Fix**: Add the colon at the end of the `for` statement and close the `print()` call with a second `)`.

```python
def calculate_discount(prices, discount_rate):
    """Apply a percentage discount to a list of prices."""
    discounted = []
    for price in prices:
        if price > 0:
            new_price = price * (1 - discount_rate)
            discounted.append(round(new_price, 2))
        else:
            discounted.append(0.0)
    return discounted


if __name__ == "__main__":
    cart = [19.99, 5.50, 12.00, 0]
    print("Discounted cart:", calculate_discount(cart, 0.15))
