//Print 1 to 5

// for(let count = 1;count<=5;count++){
//     console.log("Apna College");
    
// }

//Calculate sum of 1 to 5
// let sum=0;
// for(let i=1; i<=5;i++){
//     sum= sum+i;
// }
// console.log("sum =",sum);
// console.log("loop has ended");


//while loop
// let i = 1;
// while(i<=5){
//     // console.log("i=",1); 
//     console.log("Chirag Kumar");
    
//     i++;
// }

//do while loop
// let i=1;
// do{
//     // console.log("Apna College");
//     console.log("i =",i);
//     i++;
// }
// while(i<=5);

//for-of loop
// let str = "Apna college";
// let size=0;
// for(let val of str){ //iterator -> characters
//     console.log("i=",val);
//     size++;
// }

// console.log("string size =",size);//10


//for-in loop
let student={
    name:"Chirag",
    age:21,
    college:"Apna College",
    cgpa:7.5,
    isPass:true,
};

for(let key in student){
    console.log("key =",key," value =",student[key]);
    
}
