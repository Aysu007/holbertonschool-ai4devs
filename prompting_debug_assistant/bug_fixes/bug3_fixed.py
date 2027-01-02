def compute_average_scores(students):
    """Calculate the average grade for each student dictionary."""
    averages = {}
    for student in students:
        name = student["name"]
        grades = student["grades"]
        if grades:
            total = sum(grades)
            averages[name] = round(total / len(grades), 2)
        else:
            averages[name] = 0.0
    return averages


if __name__ == "__main__":
    roster = [
        {"name": "Alice", "grades": [88, 92, 95]},
        {"name": "Bob", "grades": []},
        {"name": "Charlie", "grades": [70, 80]},
    ]
    result = compute_average_scores(roster)
    print(result)
    assert result == {"Alice": 91.67, "Bob": 0.0, "Charlie": 75.0}, f"Unexpected: {result}"
