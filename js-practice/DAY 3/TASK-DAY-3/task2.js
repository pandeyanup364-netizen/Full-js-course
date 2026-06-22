// 1. Create an array colors with 5 color names and log the third element.
const colors = ["Red", "Blue", "Green", "Yellow", "Black"];
console.log(colors[2]); // Green

// 2. Create an object book.
const book = {
  title: "JavaScript Basics",
  author: "John Doe",
  pages: 250,
  publishedYear: 2024
};
console.log(book);

// 3. Add isRead: true immutably.
const updatedBook = {
  ...book,
  isRead: true
};
console.log(updatedBook);

// 4. Create an array of 3 student objects.
const students = [
  { name: "Ram", grade: "A" },
  { name: "Sita", grade: "B+" },
  { name: "Hari", grade: "A+" }
];
console.log(students);

// 5. Create a nested company object.
const company = {
  name: "Tech Nepal",
  location: "Kathmandu",
  employees: ["Ram", "Sita", "Hari"]
};
console.log(company);

// 6. Increase each number by 5 immutably.
const numbers = [10, 20, 30];

const increasedNumbers = numbers.map(num => num + 5);

console.log(increasedNumbers); // [15, 25, 35]

// 7. Add color property to car immutably.
const car = {
  brand: "Toyota",
  model: "Corolla"
};

const updatedCar = {
  ...car,
  color: "White"
};

console.log(updatedCar);

// 8. Add item at the beginning immutably.
const shoppingList = ["Milk", "Bread", "Eggs"];

const newShoppingList = ["Rice", ...shoppingList];

console.log(newShoppingList);

// 9. Create profile with nested address.
const profile = {
  name: "Binod",
  age: 20,
  address: {
    city: "Kathmandu",
    country: "Nepal"
  }
};

console.log(profile);

// 10. Create new array with only name and price.
const products = [
  { name: "Laptop", price: 50000, stock: 10 },
  { name: "Phone", price: 30000, stock: 20 },
  { name: "Tablet", price: 20000, stock: 15 }
];

const productInfo = products.map(product => ({
  name: product.name,
  price: product.price
}));

console.log(productInfo);