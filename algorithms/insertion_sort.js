let arr = [1, 4, 5, 8, 9, 7, 6, 4, 3, 21];

function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j;
    for (j = i - 1; j >= 0 && arr[j] > key; j--) {
      arr[j + 1] = arr[j];
    }
    arr[j + 1] = key;
  }
  console.log(arr);
}
insertionSort(arr);
