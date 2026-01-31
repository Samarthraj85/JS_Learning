// function myFunction(){
//     console.log("Chirag Kumar");
//     console.log("MCA student");
// }


// function myFunction(msg){//parameter ->input
//     console.log(msg);
    
// }
// myFunction("I love javascript");//argument

//Function -> 2 numbers, sum

// 4+5

// function sum(x,y){
//     let val = x + y; 
//     console.log(val);
    
// }
// sum(4,5);


function sum(x,y){
    //function local variables -> scope
    s = x+y;
    console.log("before return");
    return s;
}

let val = sum(3,4);
console.log(val);
