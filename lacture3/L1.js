//Loops and Strings
name = "Rajjj"
for(let i = 1; i <=5; i++){
    console.log("name is :" + name);
}


//exampole2 
let table = 4;
for(let i =1; i<=10;i++){
    table = 4 * i;
    console.log("table of 4 is :" + table);
}

//example 3 
//While Loop

let number = 1;
while(number <=10){

    console.log("number is :" + number);
    number++;
}

//example 4
//do while loop

let n =  10;
do{
    
    console.log("number is :", n);
    n++;
}while(n <=20);

//For of loop
//for of loop is used  to ittrate over the value of the array or strings;

//for(let value of array/string){
//     //code to be executed
// }

let name1 = "Rajjj";
let length = name1.length;
console.log("length of name is :" + length);

for(let i of name1){
    console.log("i =" ,i);
}

//for in loop
//for in loop is used to ittrate over the index of the array or strings;

//return keys of objects

//for(let index in array/string){
//     //code to be executed
// }

let student = {
    name: "Rahul",
    age :20,
    course: "BCA",
    CGPA: 8.5


};

for(let key in student){
    console.log("key is :" + key );
    console.log("value is :" + student[key]);
}