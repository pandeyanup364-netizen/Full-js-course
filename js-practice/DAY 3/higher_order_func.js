// Higher order function: thosse fnctions which takes another function as an arguments or returns the functions.
// Example
// arr: arry, operation: function
let applyOperation = (arr, operation) => {
    return arr.map(operation);
}
let myNumbers = [1, 2, 3, 4, 5];
let double = applyOperation(
    myNumbers,
    (e, i)=> e * e
)
console.log("doubled numbers", double);
let cubeRed = applyOperation(
    myNumbers,
    (e, i) => e * e * e
)
console.log("cubed numbers", cubeRed);
