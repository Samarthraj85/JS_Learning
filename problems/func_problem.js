// Create a function using the Function keyword that takes a String as an argument & returns the number of vowels in the String.


// function countVowels(str){
//  //"ApnaCollege" , count = 0
//  let count = 0;
//  for(const char of str){
//     if(char === "a"|| char === "e" ||char==="i" ||char==="o" || char==="u"){
//         count++;
//     }
//  }
//  console.log(count);
 
// }
// countVowels("Chirag");


//Create an arrow function to perform the same task

const countVow = (str) => {
   
let count = 0;
 for(const char of str){
    if(char === "a"|| char === "e" ||char==="i" ||char==="o" || char==="u"){
        count++;
    }
 }
 console.log(count);
}

countVow("Encylopedia");