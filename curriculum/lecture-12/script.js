// function hello() {
//     console.log("hello");
// }

// setTimeout(hello, 3000)

// console.log("one")
// console.log("two")

//callback :- a function that is passed in another function is called callback
// function sum(a, b) {
//     console.log(a + b)
// }

// function calc(a, b, sumCallback) {
//     sumCallback(a, b);
// }
// calc(387, 3897, sum)

//callback hell :-some sort of nested callbacks making it difficult to understand
// function getData(dataid, dataid2) {
//     setTimeout(() => {
//         console.log("data", dataid)
//         if (dataid2) {
//             dataid2();
//         }
//     }, 2000);
// }

// getData(1, () => {
//     getData(2, ()=>{
//         getData(3);
//     });
// })

//promises
// let promise = new Promise((resolve, reject) => {
//     console.log("i`m a Promise");
//     resolve("some error occured")
// })

// function getData(dataid, dataid2) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data", dataid)
//             resolve("success")
//             if (dataid2) {
//                 dataid2();
//             }
//         }, 2000);
//     })
//  }

// const getPromise = () => {
//     return new Promise((resolve,reject) => {
//         console.log("i am a promsie");
//         reject("error");
//     });
// };

// let promise = getPromise();
// promise.then((res) => {
//     console.log("promise fullfilled", res);
// });

// function getData(dataid, dataid2) {
//     return new Promise((resolve, reject) =>
//     setTimeout(() => {
//         console.log("data", dataid)
//         resolve("success")
//         if (dataid2) {
//             dataid2();
//         }
//     }, 2000));
// }

// getData(1).then((res) => {
//     console.log(res);
//     getData(2).then((res) =>{ // p1 is not necessary
//         console.log(res)
//     })
// })

//async-await
// function api() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("weather data");
//       resolve("success");
//     }, 2000);
//   });
// }

// async function getWeatherData() {
//   await api();
//   await api();
// }
// getWeatherData();

function getData(dataid) {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      console.log('data', dataid);
      resolve('success');
    }, 2000)
  );
}

async function getalldata() {
  console.log('getting data 1....');
  await getData(1);
  console.log('getting data 2....');
  await getData(2);
  console.log('getting data 3....');
  await getData(3);
  console.log('getting data 4....');
  await getData(4);
  console.log('getting data 5....');
  await getData(5);
  console.log('getting data 6....');
  await getData(6);
}
getalldata();

//IIFE :- immediately invoked function expression   (function)();  no need to call function
// (async function () {
//   console.log("getting data 1....");
//   await getData(1);
//   console.log("getting data 2....");
//   await getData(2);
//   console.log("getting data 3....");
//   await getData(3);
//   console.log("getting data 4....");
//   await getData(4);
//   console.log("getting data 5....");
//   await getData(5);
//   console.log("getting data 6....");
//   await getData(6);
// })();
