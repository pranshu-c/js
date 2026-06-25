// let user = {
//     username : 'pranshu',
//     age : 15,
//     isSignedIn : true,

//     getUserDeatils: function(){
//         console.log(this.username)
//     }
// }
// console.log(user.getUserDeatils())

function car(company, model, manufactured) {
  ((this.company = company), (this.model = model));
  this.manufactured = manufactured;

  return this;
}
//'new' is a constructor function
let car1 = new car('hundai', 'i20', 2022); //'new' gives separate instances to perform tasks
let car2 = new car('Toyota', 'Hycross', 2022); //'new' also prevents overriding of a function

console.log(car1);
