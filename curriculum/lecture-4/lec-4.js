let arr = [1, 2, 3, 4, 4, 5, 6, 7, 8];
arr.push(9);
arr.unshift(0);

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}

//arr splice
let a = [1, 2, 3, 4, 5, 6];

a.splice(2, 0, 101);
