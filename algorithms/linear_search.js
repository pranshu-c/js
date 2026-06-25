let users = [
  {
    username: 'pranshu',
    email: 'pranshu@Abc.com',
  },
  {
    username: 'vivek',
    email: 'vivek@Abc.com',
  },
  {
    username: 'raj',
    email: 'raj@Abc.com',
  },
];

function isExists(users, keyval) {
  for (let i = 0; i < users.length; i++) {
    if (Object.values(users[i]).includes(keyval)) {
      console.log(Object.values(users[i]));
    }
  }
  if (!Object.values(users).includes(keyval)) {
    return false;
  }
}
console.log(isExists(users, 'raj'));
