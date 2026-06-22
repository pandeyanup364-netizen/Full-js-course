// loop in js
// for loop
for (let i = 0; i < 5; i++) {
    console.log(i);
}
// while loop
let j = 0;
while (j < 5) {
    console.log(j);
    j++;
}
// do while loop
let k = 0;
do {
    console.log(k);
    k++;
} while (k < 5);

//for of loop
let arr = ["apple", "banana", "orange"];
for (let fruit of arr) {
    console.log(fruit);
}
// for in loop
let student = {
    name: "binod",  
    age: 25,
    address: "Kathmandu"
}
for (let key in student) {
    console.log(key, ":", student[key]);
}

//forEach loop
arr.forEach((fruit, index) => {
    console.log(index, ":", fruit);
});

//map loop
let arr2 = arr.map((fruit) => {
    return fruit.toUpperCase();
});
console.log(arr2);






// for each loop

let prices = [100, 200, 300];
prices.forEach((price, index) => {
    console.log(index, ":", price);
});






//upading each element by adding 5 and print new array using loop 


let res=prices.map(
    (e,i)=>{
        return e+5
    }
)

console.log("updated prices:",res)





//reduce loop

let prices2=[100,200,300]
let total=prices2.reduce((acc,price)=>{
    return acc+price
},10)

console.log("total price:",total)