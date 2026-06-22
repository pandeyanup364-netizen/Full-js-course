let temp=[10,40,50,60,70]

console.log("temp:",temp);

console.log("after spread operator:",...temp);

//marge two array using spread operator
let t1=[22,33,44];
let margeeArray=[...temp,...t1];
console.log("margeeArray:",margeeArray);

//using rest operator (...)
let add=(...values)=>{
    let res=values.reduce(
        (acc,e)=>acc=e
    )
    console.log("result:",res)
}
add(10,20,30,40,50)