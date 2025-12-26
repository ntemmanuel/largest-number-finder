function largestOfAll(arr) {
  let largestNumber = [];

  for (let i = 0; i < arr.length; i++) {
    // Reset "largest" to the first element of each sub-array
    let largest = arr[i][0];

    for (let j = 1; j < arr[i].length; j++) {
      if (arr[i][j] > largest) {
        largest = arr[i][j];
      }
    }
    // Push only the final largest number of this sub-array
    largestNumber.push(largest);
  }

  return largestNumber;
}

console.log(
  largestOfAll([
    [4, 1, 3, 9],
    [13, 35, 18, 26],
    [32, 35, 97, 39],
    [1000000, 1001, 857, 1],
  ])
); // Output: [9, 35, 97, 1000000]
