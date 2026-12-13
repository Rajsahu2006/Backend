//Promt the user to enter their name .Generate a username for them 
//based on the input .start username with @,followed by their name and
//ending with the full name 

let name = prompt("Enter your full name");
let username = "@" + name.split(" ") + name.length;
console.log("Your generated username is: " + username);