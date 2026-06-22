let friuts=["apple","banana","orange"];

//destructuring array

let [a,b,c]=friuts;

console.log("a:",a);
console.log("b:",b);
console.log("c:",c);


//object destructuring
let book={
    name:"math",
    price:500,
    author:"binod"
}


let {price,name}=book;

console.log("price:",price);
console.log("name:",name);