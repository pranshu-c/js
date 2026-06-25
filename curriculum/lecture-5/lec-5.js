function myfunction() {
  console.log('welcome to Apna College');
  console.log('my name is Pranshu');
}
myfunction();

//arrow function
const arrowSum = (a, b) => {
  console.log(a + b);
};
arrowSum(1000, 1000);

//for each
let arr = ['pune', 'mumbai', 'delhi'];
arr.forEach((val) => {
  console.log(val.toUpperCase());
});

//map function
let arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let newarr = arr1.map((val) => {
  return val ** 3;
});
console.log(newarr);

//filter
let a = [1, 23, 456, 7686, 234546];
let new_a = a.filter((val) => {
  return val % 2 === 0;
});
console.log(new_a);

//reduce
let ar = [12, 47, 55, 56, 764, 2, 213];
let newar = ar.reduce((prev, curr) => {
  return prev > curr ? prev : curr;
});
console.log(newar);
