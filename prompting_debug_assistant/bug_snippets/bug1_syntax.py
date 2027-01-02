def calculate_discount(prices, discount_rate):
    """Apply a percentage discount to a list of prices."""
    discounted = []
    for price in prices
        if price > 0:
            new_price = price * (1 - discount_rate)
            discounted.append(round(new_price, 2))
        else:
            discounted.append(0.0)
    return discounted


if __name__ == "__main__":
    cart = [19.99, 5.50, 12.00, 0]
    print("Discounted cart:", calculate_discount(cart, 0.15)
