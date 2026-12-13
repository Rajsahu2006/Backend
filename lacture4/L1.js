//Arrays in js

// let name = ["John", "Doe", "Smith", "Jane"];
// console.log(name); //object

// console.log(name[0]); //John

// for (let i = 0; i < name.length; i++) {
//     console.log(name[i]);
// }

// name.push("Alice"); //add element at the end
// console.log(name);


//Practice problem: Calculate average of total marks

// let marks = [85,97,44,37,76,60];

// let sum = 0;

// for (let i = 0; i < marks.length; i++) {
//     sum += marks[i];
// }
// let average = sum / marks.length;

// console.log(`Average of total marks is: ${average}`);

//practise problem:

let prize = [250 , 645, 300, 900 , 50];
for (let i = 0; i < prize.length; i++) {
    console.log(prize[i]);
    let offer = prize[i] * 0.10;
    let finalPrize = prize[i] - offer;
    console.log(`Final prize after 10% discount is: ${finalPrize}`);
}


//Array methods in js

// 1 push() - add element at the end of array
// 2 pop() - remove element from the end of array
// 3 shift() - remove element from the start of array
// 4 unshift() - add element at the start of array
// 5 splice() - add/remove element at any position in array
// 6 slice() - create a new array from existing array
// 7 indexOf() - find index of an element in array
// 8 includes() - check if an element is present in array or not

//push() methods

let fruits = ["Apple", "Banana", "Mango"];
fruits.push("Orange"); //add element at the end
console.log(fruits); //["Apple", "Banana", "Mango", "Orange"]

//pop() methods

fruits.pop("Orange"); //remove element from the end
console.log(fruits); //["Apple", "Banana", "Mango"]

//shift() methods

fruits.shift("Apple"); //remove element from the start
console.log(fruits); //["Banana", "Mango"]

//unshift() methods

fruits.unshift("Grapes");
console.log(fruits); //["Grapes", "Banana", "Mango"]

//splice() methods
//splice(index, number of elements to remove, element to add)


fruits.splice(1, 0, "Pineapple"); //add element at index 1
console.log(fruits); //["Grapes", "Pineapple", "Banana", "Mango"]

//slice() methods

let newFruits = fruits.slice(1, 3); //create a new array from index 1 to 2
console.log(newFruits); //["Pineapple", "Banana"]

//tostring() methods

let fruitsString = fruits.toString(); //convert array to string
console.log(fruitsString); //"Grapes,Pineapple,Banana,Mango"

//concat maethod

let veg = ["potato" , "tomato", "onion " , "carrot"];

let nonVeg = ["chicken", "fish", "mutton"];

let food = veg.concat(nonVeg); //combine two arrays
console.log(food); //["potato", "tomato", "onion", "carrot", "chicken", "fish", "mutton"]