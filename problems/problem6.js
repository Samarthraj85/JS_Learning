// For a given Array with marks of students ->[85,97,44,37,76,60]. Find the average marks of the entire class.

const marks = [85, 97, 44, 37, 76, 60];

let sum=0;
 for(let val of marks){
    sum+= val;
 }

 let avg = sum/marks.length;
 console.log(`avg marks of the class = ${avg}`);
 