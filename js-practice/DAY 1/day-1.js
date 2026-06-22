console.log("Hello world!");
// variables var, let, const
// Dynamic typed data types
// var : global scope, or function scope
var a = "Hello";
console.log(a);
a = 10;
console.log(a);
// let and const : block scope
let b = "true";
console.log(b);
const c = 14.678;
console.log(c);

// function scope example
function add(a, b) {
    var x = 100; // function scope
    console.log("x:", x);
    return a + b;
}
let res = add(5, 10);
console.log("res:", res);
// arrow function
let multiply = (a, b, c) => {
    console.log("multiply res:", a * b * c);
    //block scope example
    if ("true") {
        console.log("Inside if block");
        var y = "welcome";
        let z = "to JavaScript";
    }
    console.log("y:", y);
    // z is block scope variable so cannot be accessed outside the block
    // console.log("z:", z); 
}
multiply(2, 3, 4);

let mymessage = "Always be Discipline"
let myname = "binod B.K"
let fullmessage = `${mymessage} ${myname}`;
console.log(fullmessage)
// using template literals
let fullmessageTL = `my message = ${mymessage} ${myname}`;
console.log(fullmessageTL)
//default parameters
let calculate = (a, b = 1) => {
    return a / b;
}
let calculateRes = calculate(10);
console.log("calculate result =", calculateRes);
let res2 = calculate(10, 2);
console.log("calculate result 2 =", res2);
