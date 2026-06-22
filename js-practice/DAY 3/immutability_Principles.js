//  immutability principles: Always use the copy of original data so that original data remains original or may not midified refers to the immutability principles
let array = [1, 2, 3];
// array[3] = 23;
let temp = [...array,];
temp[3] = 23;
console.log("original data", array);
console.log("temp data", temp);

// in objects
let obj = {name: "binod"};
// let tempobj = obj; here original obj chamge when tempobj change
let  tempObj = {...obj};
tempObj.name = tempObj.name.toUpperCase();
console.log("original data", obj);
console.log("modified data", tempObj);