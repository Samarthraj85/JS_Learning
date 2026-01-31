// create a game where you start with any random game Number. ask the user to keep guessing the game number until the user enters correct value

let gameNum=25;
 let userNum = prompt("Guess the game number:");

 while(userNum != gameNum){
  userNum = prompt(" You entered wrong number Guess again:");
 }
console.log("Congratulations, you guessed the correct number");
