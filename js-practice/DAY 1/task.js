
// Task 1 – Variables and Template Literals
// Create two variables and combine them using template literals

let firstName = "John";
let lastName = "Doe";

let message = `Hello, ${firstName} ${lastName}!`;

console.log(message);



// Task 2 – let Scope
// Create a let variable inside a block and try to access it outside

{
    let myVar = "Inside block";
    console.log(myVar);
}

// This will give an error because myVar is block scoped
// console.log(myVar);



// Task 3 – Arrow Function Simple
// Create an arrow function that greets a person

let greet = (name) => {
    return `Hello, ${name}!`;
};

console.log(greet("Alex"));



// Task 4 – Arrow Function with Multiple Parameters
// Multiply two numbers using an arrow function

let multiply = (num1, num2) => {
    return num1 * num2;
};

console.log(multiply(5, 6));



// Task 5 – Object Destructuring
// Extract name and country from an object

let person = {
    name: "Sarah",
    age: 22,
    country: "Nepal"
};

let { name, country } = person;

console.log(name);
console.log(country);



// Task 6 – Array Destructuring
// Extract first two values from an array

let numbers = [10, 20, 30, 40];

let [first, second] = numbers;

console.log(first);
console.log(second);



// Task 7 – Default Parameters
// Use a default value if no argument is provided

function sayHello(name = "Guest") {
    return `Hello, ${name}!`;
}

console.log(sayHello("David"));
console.log(sayHello());



// Task 8 – Rest Operator
// Sum multiple numbers using rest operator

function sumAll(...numbers) {
    let sum = 0;

    for (let num of numbers) {
        sum = sum + num;
    }
    return sum;
}

console.log(sumAll(1, 2, 3, 4));



// Task 9 – Spread Operator with Arrays
// Merge two arrays into one

let array1 = [1, 2, 3];
let array2 = [4, 5];

let mergedArray = [...array1, ...array2];

console.log(mergedArray);



// Task 10 – Merge and Destructure Objects
// Merge two objects and extract specific values

let obj1 = {
    a: 1,
    b: 2
};

let obj2 = {
    c: 3,
    d: 4
};

let mergedObject = {
    ...obj1,
    ...obj2
};

let { a, d } = mergedObject;

console.log(a);
console.log(d);