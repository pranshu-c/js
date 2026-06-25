let arr = [1, 2, 34, 4, 5, 6, 7, 87, 4, 5, 1, 32, 12, 2, 0];

function largestSum(arr, num) {
  let max = 0;
  for (let i = 0; i < arr.length - num + 1; i++) {
    let n = 0;
    for (let j = 0; j < num; j++) {
      n += arr[i + j];
    }
    if (n > max) {
      max = n;
    }
  }
  console.log(max);
}
largestSum(arr, 4);
