function sortNumbersAscending(rawValues) {
  const cleaned = rawValues.map((val) => Number(val));
  cleaned.sort((a, b) => a - b);
  return cleaned;
}

function getFormattedDate(isoDateString) {
  const date = new Date(isoDateString);
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const year = date.getUTCFullYear();
  return `${year}-${month}-${day}`;
}

const sorted = sortNumbersAscending(["10", "2", "100", "25", "3"]);
const formatted = getFormattedDate("2027-01-15T00:00:00Z");

console.log("Sorted:", sorted);
console.log("Formatted Date:", formatted);
console.assert(
  JSON.stringify(sorted) === JSON.stringify([2, 3, 10, 25, 100]),
  `Unexpected sort: ${sorted}`
);
console.assert(formatted === "2027-1-15", `Unexpected date: ${formatted}`);
