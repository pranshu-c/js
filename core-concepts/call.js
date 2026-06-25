function checkUsername(username) {
  this.username = username;
}
function createUser(username, email, pass) {
  checkUsername.call(this, username);
  this.email = email;
  this.pass = pass;
}

let user = new createUser('pranshu', 'pranshu@chats.com', 12345678);
console.log(user);
