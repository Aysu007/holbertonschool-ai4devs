def compute_average_scores(students):
    """Calculate the average grade for each student dictionary."""
    averages = {}
    for student in students:
        name = student["name"]
        grades = student["grades"]
        total = sum(grades)
        averages[name] = round(total / len(grades), 2)
    return averages


if __name__ == "__main__":
    roster = [
        {"name": "Alice", "grades": [88, 92, 95]},
        {"name": "Bob", "grades": []},
        {"name": "Charlie", "grades": [70, 80]},
    ]
    print(compute_average_scores(roster))
