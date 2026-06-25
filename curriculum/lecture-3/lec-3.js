//calculate sum of 1 to 5
let sum = 0;
for (let i = 1; i <= 5; i++) {
  sum += i;
}
console.log('sum =', sum);

// while loop
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}

//do while loop
let j = 1;
do {
  console.log('j =', j);
  j++;
} while (j <= 5);

//for-of loop used for string
let str = 'pranshupatel';
for (const i of str) {
  console.log(i);
}

//for=in loop used for objects
let student = {
  name: 'pranshu patel',
  age: 15,
  cgpa: 4.0,
  ispass: true,
};
for (const key in student) {
  console.log('key = ', key, 'value = ', student[key]);
}

//template literal
let obj = {
  item: 'pen',
  price: 10,
};
let output = `the cost od ${obj.item} is ${obj.price} ruppes`;
console.log(output);

//str.slice
let sstr = 'hello';
console.log(sstr.slice(0, 3));

//str.concat
let str1 = 'Pranshu';
let str2 = 'patel';

let newstr = str1 + str2;
console.log(newstr);

let res = str1.concat(str2);
console.log(res);

//str.replace
let str3 = 'abcdefgh';
console.log(str3.replace('egfh', 'wxyz'));
