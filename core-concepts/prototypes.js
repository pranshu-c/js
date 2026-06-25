let username = 'pranshupatel       ';

//almost every thing in javascript in javascript passes through objects
//objects is at the top of Hierarchy
Object.prototype.trueLength = function () {
  console.log(`trueLength of string is ${this.trim().length}`);
};
//a function injected in object will inject it to almost every other objects(string,array etc) or methods(function)

username.trueLength();
'mynameispranshupatel'.trueLength();
