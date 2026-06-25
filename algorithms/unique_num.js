let a = [
  1, 2, 3, 7, 3, 6, 7, 8, 7, 5, 6, 4, 2, 3, 3, 3, 5, 6, 6, 2, 4, 1, 3, 4, 5, 6, 5, 3, 4, 2, 2,
];

function isUnique(arr) {
  let seen = {};
  let uniquenumbers = [];

  for (let i = 0; i < arr.length; i++) {
    let num = arr[i];

    if (!seen[num]) {
      uniquenumbers.push(num);
      seen[num] = true;
    }
  }
  return uniquenumbers;
}
let newarr = isUnique(a);

console.log(newarr.sort());
