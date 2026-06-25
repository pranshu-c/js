function one() {
  username = 'pp';

  function two() {
    username2 = 'pp2';
    console.log(username);
  }
  two();
  //    console.log(username2)//cannot be accesed outside of a child
}
one();

if (true) {
  username1 = 'pranshupatel';
  if (username1 === 'pranshupatel') {
    username2 = 'user2';
    console.log(username1);
  }
}
