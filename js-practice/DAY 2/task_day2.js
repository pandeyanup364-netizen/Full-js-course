// // Task 1 — “this” inside an object method Create a user object that has name and login() method. Inside login(), print the username using this.name. Goal: understand object method context

let user = {
  name: "Binod",
  login() {
    console.log(this.name);
  }
};

user.login();


// Task 2 — "this" losing context + bind fixTask 2 — “this” losing context Create a button click example (even if simulated) where calling a method loses this, then fix it using .bind(this) Goal: experience the common UI bug

let button = {
  text: "Submit",
  click() {
    console.log(this.text);
  }
};

let clickFn = button.click;
clickFn(); // undefined

let fixedClick = button.click.bind(button);
fixedClick();


//  3 — Module: Export a config Create a config.js and export API_BASE_URL, then import it inside main.js and print it. Goal: share configuration across modules

// config.js
export const API_BASE_URL = "https://api.example.com";

// main.js
import { API_BASE_URL } from "./config.js";
console.log(API_BASE_URL);


// Task 4 — Module: Utility functionsTask 4 — Module: Utility functions
// Make a utils.js with:
// formatCurrency()
// generateRandomId()
// getTodayDate()
// Import and use them in another file.
// Goal: reusable utility module


// utils.js
export function formatCurrency(price) {
  return "$" + price;
}

export function generateRandomId() {
  return Math.floor(Math.random() * 1000);
}

export function getTodayDate() {
  return new Date().toLocaleDateString();
}

// main.js
import {
  formatCurrency,
  generateRandomId,
  getTodayDate
} from "./utils.js";

console.log(formatCurrency(500));
console.log(generateRandomId());
console.log(getTodayDate());


//  5 — Class representing a Product
// Create a class Product with:
// name
// price
// getInfo()
// Create an object and print info.
// Goal: basic classes in real products


class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  getInfo() {
    console.log(this.name, this.price);
  }
}

let p1 = new Product("Laptop", 1000);
p1.getInfo();

//  6 — Inheritance example
// Create Product, then extend a new class FoodProduct that has an expiry date
// Goal: model real objects with OOP


class FoodProduct extends Product {
  constructor(name, price, expiry) {
    super(name, price);
    this.expiry = expiry;
  }

  getInfo() {
    console.log(this.name, this.price, this.expiry);
  }
}

let food = new FoodProduct("Milk", 50, "2026-06-01");
food.getInfo();

//  7 — Promise for fetching settings
// Create a function that returns a Promise that resolves after 2 seconds with app settings (theme, language).
// Use .then() to print them.
// Goal: simulate async settings

function getSettings() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        theme: "dark",
        language: "en"
      });
    }, 2000);
  });
}

getSettings().then((settings) => {
  console.log(settings);
});


//  8 — async/await fetching mock data
// Create a function fetchUsers() that returns a Promise with an array of users after 1 second.
// Use async/await to get and log users.
// Goal: basic async API task

function fetchUsers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["Ram", "Sita", "Binod"]);
    }, 1000);
  });
}

async function showUsers() {
  let users = await fetchUsers();
  console.log(users);
}

showUsers();


// 9 — try/catch handling API errors
// Modify the previous task so the promise randomly rejects.
// Add try/catch to show a friendly message.
// Goal: handle API failures safely

function fetchData() {
  return new Promise((resolve, reject) => {
    let ok = Math.random() > 0.5;

    setTimeout(() => {
      if (ok) {
        resolve(["User1", "User2"]);
      } else {
        reject("API failed");
      }
    }, 1000);
  });
}

async function loadData() {
  try {
    let data = await fetchData();
    console.log(data);
  } catch (error) {
    console.log("Something went wrong:", error);
  }
}

loadData();


// 10 — Combine everything
// Build a tiny app flow:
// Import config
// Create Product class
// Fetch mock product list using async/await
// Handle errors using try/catch
// Log formatted result using a utility function
// Goal: mini end-to-end realistic module


// config.js
export const API = "https://api.shop.com";

// utils.js
export function formatPrice(price) {
  return "$" + price;
}

// product.js
class ProductItem {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  getInfo() {
    return this.name + " " + formatPrice(this.price);
  }
}

// main.js
async function fetchProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { name: "Phone", price: 500 },
        { name: "Tablet", price: 300 }
      ]);
    }, 1000);
  });
}

async function app() {
  try {
    console.log(API);

    let items = await fetchProducts();

    items.forEach(item => {
      let product = new ProductItem(
        item.name,
        item.price
      );

      console.log(product.getInfo());
    });

  } catch (error) {
    console.log("Error:", error);
  }
}

app();