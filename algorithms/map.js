let data = new Map([
  ['name', 'pranshu'],
  ['age', 15],
  ['email', 'pranshu@chats.com'],
]);

let x = 4;

console.log(data.has('name')); //checks for key
console.log(data.get('email')); //use to get the value of the key
console.log(data.set('name', 'elite-p')); //use to set the value of the key
console.log(data.size); //use to get the size of the map

//loop on map
for (let x of data) {
  console.log(x[0]);
}
