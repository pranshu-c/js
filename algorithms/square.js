let arr1 = [1, 2, 3, 4, 5];
let arr2 = [1, 4, 9, 16, 25];

function isSquare(arr1, arr2) {
  // arr1.sort((a, b) => a - b)
  // arr2.sort((a, b) => a - b)

  if (arr1.length > arr2.length) {
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i] == arr2[i] * arr2[i]) {
        return true;
      } else {
        return false;
      }
    }
  } else {
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[j] == arr2[j] * arr2[j]) {
        return true;
      } else {
        return false;
      }
    }
  }
}

let ans = isSquare(arr1, arr2);
console.log(ans);
