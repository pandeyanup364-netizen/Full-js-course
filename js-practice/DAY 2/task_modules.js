// 1. Export a variable
// math.js
export const pi = 3.14;


// 2. Export a function
// math.js
export function add(a, b) {
  return a + b;
}


// 3. Import a function
// app.js
import { add } from "./math.js";
console.log(add(2, 3));


// 4. Export default
// user.js
export default function greet() {
  console.log("Hello");
}


// 5. Import default
// app.js
import greet from "./user.js";
greet();


// 6. Export multiple variables
// data.js
export const name = "Binod";
export const age = 20;
export const city = "Kathmandu";


// 7. Rename module on import
// app.js
import { name as userName } from "./data.js";
console.log(userName);


// 8. Export class
// student.js
export class Student {
  constructor(name) {
    this.name = name;
  }

  show() {
    console.log(this.name);
  }
}


// app.js
import { Student } from "./student.js";
let s1 = new Student("Binod");
s1.show();


// 9. Export an object
// config.js
export const config = {
  api: "abc123",
  mode: "dev"
};


// app.js
import { config } from "./config.js";
console.log(config.api);


// 10. Import everything using *
// app.js
import * as math from "./math.js";

console.log(math.pi);
console.log(math.add(5, 3));