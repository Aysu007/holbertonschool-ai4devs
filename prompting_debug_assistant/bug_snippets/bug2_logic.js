function findSecondLargest(numbers) {
  if (numbers.length < 2) {
    return null;
  }

  let largest = numbers[0];
  let secondLargest = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      secondLargest = largest;
      largest = numbers[i];
    } else if (numbers[i] > secondLargest && numbers[i] !== largest) {
      secondLargest = numbers[i];
    }
  }

  return secondLargest;
}

const scores = [50, 20, 10, 40, 30];
console.log("Second largest:", findSecondLargest(scores));
