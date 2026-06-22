// pure function: those which do not has side effects i.e. does not depends on external variabale
let calculateAreaofRectangle = (length, breadth) => {
    return length * breadth;
}
let areaofRect = calculateAreaofRectangle(5, 3);
console.log("area of rectangle", areaofRect);
// impure function:those functon that has side effect i.e result of the functon always depends on the external variable
//example of impure function
const PI = 3.14;
let perimeterofcircle = (radius) => {
    return 2 * PI * radius;
}
let pc = perimeterofcircle(5);
console.log("perimeter of circle", pc);