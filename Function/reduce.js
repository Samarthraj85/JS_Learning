// let arr = [1,2,3,4,5,6,7,8,9,10];
//  const output = arr.reduce((res,curr) =>{
//     return res +curr;
// });
// console.log(output);



//largest number
let arr = [7,3,8,5,11];
const max= arr.reduce((prev,curr) =>{
    return prev>curr?prev:curr;
});
console.log(max);//11

