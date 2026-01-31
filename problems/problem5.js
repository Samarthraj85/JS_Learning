//Prompt the user to enter their full name. generate a username for them based on the input.
// Start username with @,followed by their full name and ending with the fullname length.
//eg:username = "chiragkumar",
// username should be"@chiragkumar08".

let fullName =prompt("Enter your fullName without spaces");
let username= "@" + fullName +fullName.length;
console.log(username);
