let arr = [1, 5, 6, 7, 9, 3, 2, 8, 90, 4, 78, 98, 34, 56, 78, 0];

function bubbleSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  console.log(arr);
}
bubbleSort(arr);
