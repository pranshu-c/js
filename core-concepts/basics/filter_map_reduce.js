// // filter
// let a = [1,2,3,4,5,6,7,8,9]

// let grtnum = a.filter((num)=> num>=5)

// console.log(grtnum)

// // map
// let b = [12,1,1,3,3,35,5,5,5,43,45,]

// let lessitem = b.map((item)=>{//map returns value in boolean format
//      return item<5
// })
// console.log(lessitem)

// //reduce
// let arr = [1, 2, 3, 4, 5]
// let newarr = arr.reduce((acc, curval) => {
//     console.log(`acc=${acc} and curval=${curval}`)
//     return acc + curval
// }, 0)
// console.log(newarr)

//practise
let books = [
  { name: 'book1', genre: 'science friction', publish: 1921, edition: 2005 },
  { name: 'book2', genre: 'history', publish: 1981, edition: 2015 },
  { name: 'book3', genre: 'fantasy', publish: 1980, edition: 2005 },
  { name: 'book4', genre: 'science friction', publish: 1996, edition: 2005 },
  { name: 'book5', genre: 'thriller', publish: 2001, edition: 2005 },
  { name: 'book6', genre: 'autobiography', publish: 2007, edition: 2005 },
  { name: 'book7', genre: 'fairy tale', publish: 1997, edition: 2005 },
  { name: 'book8', genre: 'history', publish: 1998, edition: 2005 },
  { name: 'book9', genre: 'science friction', publish: 2017, edition: 2021 },
];

let userbooks = books.filter((bk) => {
  return bk.publish >= 2000;
});
console.log(userbooks);
