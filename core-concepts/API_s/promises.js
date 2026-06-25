// let promiseOne = new Promise(function (resolve, reject) {
//     console.log("promise task completed")
//     resolve()//resolve and then is connected
// })
// //first promise will fullfileed then resolve will called
// promiseOne.then(function(){
//     console.log("promise consumed")
// })

// new Promise((resolve, reject) => {
//     resolve({ username: 'Pranshu Patel', age: 15 })
// }).then((user) => {
//     console.log(user.age)
// })

// let promiseThree = new Promise(function (resolve, reject) {
//     let error = false;
//     if (error != true) {
//         resolve({ username: 'abc', contacts: 150 })
//     }
//     else {
//         reject('error')
//     }
// })
// // .then((user) => {
// //     let data = user.username
// //     return data
// // }).then((data) => {
// //     console.log(data)
// // }).catch((e) => {
// //     console.log(e)
// // })

// async function responseOfPromiseThree() {
//     try {
//         let response = await promiseThree
//         console.log(response.username)
//     } catch (err) {
//         console.log(err)
//     }
//     // let response = await promiseThree
//     // console.log(response.username)
// }
// responseOfPromiseThree()

async function allTheUser() {
  try {
    let response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    let data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}
allTheUser();
