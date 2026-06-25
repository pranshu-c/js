class user {
  constructor(username, mobileNum, email, password) {
    this.username = username;
    this.mobileNum = mobileNum;
    this.email = email;
    this.password = password;
  }

  get username() {
    return this._username;
  }
  set username(val) {
    this._username = val;
  }
}

let user1 = new user('pranshu', +91 - 9276359000, 'pranshu@chats.com', '1234abc');
console.log(user1.username);
