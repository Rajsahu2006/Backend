//Print all even numbers from 1 to 100

// let evennumber = 1;

// for(let i = 0; i <=100; i++){
//     if(i %2 ===0){
//         console.log("even number is :" + i);

//     }else{
//         console.log("odd number is :" + i);
//     }
// }

//Create a game where you start with any random game number. Ask
//the user to guess the number until the user gussess the correct value.

let randomnumber = 26;
let guessnumber = prompt("Guess the number between 1 to 100");

while(guessnumber != randomnumber){
    if(guessnumber < randomnumber){
        console.log("Your guess is too low. Try again.");
    }else{
        console.log("Your guess is too high. Try again.");
    }
    guessnumber = prompt("Guess the number you entered is wrong");
}

console.log("Congratulations! You guessed the correct number: " + randomnumber);