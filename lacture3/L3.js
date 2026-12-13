//Strings

//Strings are immutable in Javascript.

let str1 =  "Hello world";
let str2 = "hay this is a string";

console.log(str1.length);
console.log(str2.toUpperCase());
console.log(str2.toLowerCase());
console.log(str1.charAt(0));


//Template literals

let obj = {
    name: "Jhon",
    age: 25,
    city: "New York"

};
console.log(`My name is ${obj.name}, \n I am ${obj.age} years old and \n I live in ${obj.city}.`);

//Escaping characters 
// \n = next line
// \t = tab space
// \' = single quote
// \" = double quote
// \\ = backslash

//Trim method removes whitespace from both ends of a string.

let str3 = "   Hello world   ";
console.log(str3.trim());

//Slice method

let str4 = "Hello world";
console.log(str4.slice(0,5)); //Hello
console.log(str4.slice(6)); //world

//concat method

let str5 = "Hello";
let str6 = "World";
console.log(str5.concat(" ", str6)); //Hello World

//Replace method

let str7 = "He is a good boy";
let result = str7.replace("He", "Jhon");
console.log(result); //Jhon is a good boy

//charAt method

let str8 = "Hello world";
console.log(str8.charAt(0)); //H
console.log(str8.charAt(6)); //w