let a = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];

function sumZero(arr) {
  for (let i of arr) {
    for (let j = 1; j < arr.length; j++) {
      if (i + arr[j] === 0) {
        console.log([i, arr[j]]);
      }
    }
  }
}

sumZero(a);
