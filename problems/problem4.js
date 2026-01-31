//write a code which can give grades to students according to their scores:
// 80-100,A
// 70-89,B
// 60-69,C
// 50-59,D
// 0-49,F


let score = prompt("Enter the score (0-100):");
let grade;
if(score>=80 && score<=100){
    // console.log("Grade is A:");
    grade="A";
}else if(score>=70 && score<=89){
    // console.log("Grade is B");
     grade="B";
}else if(score>=60 && score<=69){
    // console.log("Grade is D");
     grade="C";
    
}else if(score>50 && score<=59){
    // console.log("Grade is D");
     grade="D";}
else if(score>=0 && score<=49){
    // console.log("Grade is F");
     grade="F";
    
}
console.log("According to your scores,your grade was:",grade);
