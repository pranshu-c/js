// let arr = "hi how are you"
// console.log(Array.isArray(arr))
// console.log(Array.from(arr))

//objects

// console.log(user1.name)
// console.log(typeof user1[sym])

// Object.freeze(user1)
// user1.email = "wehfuiwercuehjweh"
// console.log(user1)

// user1.greetings = function(){
//     console.log("hello user1");
// }
// console.log(user1.greetings())

let chatsuser = {};

chatsuser.name = 'pranshupatel';
chatsuser.age = 15;
chatsuser.email = 'pranshu@chats.com';
console.log(chatsuser);

let obj1 = { 1: 'a', 2: 'b' };
let obj2 = { 3: 'a', 4: 'b' };

let obj3 = { ...obj1, ...obj2 };
console.log(obj3);

console.log(Object.keys(obj1));
console.log(Object.values(obj1));
console.log(Object.entries(obj1));

console.log(obj3.hasOwnProperty(5));
