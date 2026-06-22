// 1. Use map to double all numbers.
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(num => num * 2);

console.log(doubled); // [2, 4, 6, 8, 10]

// 2. Use filter to get all even numbers.
const nums = [1, 2, 3, 4, 5, 6];

const evenNumbers = nums.filter(num => num % 2 === 0);

console.log(evenNumbers); // [2, 4, 6]

// 3. Use reduce to calculate the sum.
const values = [10, 20, 30, 40];

const sum = values.reduce((total, current) => total + current, 0);

console.log(sum); // 100

// 4. Use find to get first user with age > 18.
const users = [
  { name: "Ram", age: 16 },
  { name: "Sita", age: 20 },
  { name: "Hari", age: 25 }
];

const user = users.find(user => user.age > 18);

console.log(user);

// 5. Use forEach to log each fruit with index.
const fruits = ["apple", "banana", "orange"];

fruits.forEach((fruit, index) => {
  console.log(index, fruit);
});

// 6. Use map to extract only names.
const people = [
  { name: "Ram", age: 20 },
  { name: "Sita", age: 18 },
  { name: "Hari", age: 22 }
];

const names = people.map(person => person.name);

console.log(names);

// 7. Use filter to get products with price < 100.
const products = [
  { name: "Pen", price: 20 },
  { name: "Book", price: 150 },
  { name: "Pencil", price: 10 }
];

const cheapProducts = products.filter(
  product => product.price < 100
);

console.log(cheapProducts);

// 8. Use reduce to find maximum value.
const numbers2 = [10, 50, 30, 80, 40];

const max = numbers2.reduce(
  (largest, current) => current > largest ? current : largest
);

console.log(max); // 80

// 9. Get names of adults in uppercase.
const users2 = [
  { name: "Ram", age: 16 },
  { name: "Sita", age: 20 },
  { name: "Hari", age: 25 }
];

const adultNames = users2
  .filter(user => user.age >= 18)
  .map(user => user.name.toUpperCase());

console.log(adultNames);

// 10. Build HTML unordered list string.
const items = ["Apple", "Banana", "Orange"];

let html = "<ul>";

items.forEach(item => {
  html += `<li>${item}</li>`;
});

html += "</ul>";

console.log(html);