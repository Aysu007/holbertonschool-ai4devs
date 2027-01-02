function sortNumbersAscending(rawValues) {
  const cleaned = rawValues.map((val) => Number(val));
  // Attempt to sort numbers from smallest to largest
  cleaned.sort();
  return cleaned;
}

function getFormattedDate(isoDateString) {
  const date = new Date(isoDateString);
  const month = date.getMonth();
  const day = date.getDate();
  const year = date.getFullYear();
  return `${year}-${month}-${day}`;
}

console.log("Sorted:", sortNumbersAscending(["10", "2", "100", "25", "3"]));
console.log("Formatted Date:", getFormattedDate("2027-01-15T00:00:00Z"));
