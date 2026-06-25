console.log('apna college'); //"" used to print written text

let age = 24;
console.log(age); // prints the value of variable

let i = 10;
{
  let i = 20;
  console.log(i);
}
console.log(i);

const student = {
  name: 'pranshu', //key: value
  age: 15,
  cgpa: 4.0,
  ispass: true,
};
student.age = student.age + 1; // this is how value of a key in object can be changed
console.log(student);
