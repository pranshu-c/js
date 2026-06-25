let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 1, 3, 17, 4, 5, 5, 6, 6, 77];

function oddArr(arr) {
  let result = [];
  function isodd(array) {
    if (array.length === 0) {
      return;
    } else if (array[0] % 2 !== 0) {
      result.push(array[0]);
    }
    isodd(array.slice(1));
  }
  isodd(arr);
  console.log(result.sort((a, b) => a - b));
}
oddArr(arr);
