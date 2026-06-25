class user {
  constructor(username, conatct, password) {
    this.username = username;
    this.conatct = conatct;
    this.password = password;
  }

  encrypt() {
    console.log(`encrypted passwaord is ${this.password + 1378}`);
  }
  print() {
    console.log(`username is ${this.username}`);
  }
}
let user1 = new user('pranshu', '12', 'abc123');
user1.encrypt();
user1.print();

// //without classes
// function user(username, conatct, password) {
//     this.username = username
//     this.conatct = conatct
//     this.password = password
// }

// Object.prototype.encrypt = function(){
//   return `encrypted pass is ${this.password}+987`
// }

// let firstUser = new user('pranshu','159','abc123')
// console.log(firstUser.encrypt())
