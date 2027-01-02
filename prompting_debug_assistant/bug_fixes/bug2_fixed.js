function findSecondLargest(numbers) {
  if (numbers.length < 2) {
    return null;
  }

  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      secondLargest = largest;
      largest = numbers[i];
    } else if (numbers[i] > secondLargest && numbers[i] !== largest) {
      secondLargest = numbers[i];
    }
  }

  return secondLargest === -Infinity ? null : secondLargest;
}

const scores = [50, 20, 10, 40, 30];
const result = findSecondLargest(scores);
console.log("Second largest:", result);
console.assert(result === 40, `Expected 40, got ${result}`);
