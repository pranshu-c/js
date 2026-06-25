let arr = [12, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 34, 3, 2, 1];
arr.sort((a, b) => a - b);
console.log(arr);

let med = Math.floor(arr.length / 2);

function findIndex(arr, num) {
  let i = 0;
  let j = 0;
  if (num) {
    if (num <= med) {
      for (j = 0; j <= med; j++) {
        if (arr[j] == num) {
          console.log(j);
        }
      }
    } else {
      for (i = med; i < arr.length; i++) {
        if (arr[i] == num) {
          console.log(i);
        }
      }
    }
  }
}
findIndex(arr, 34);
