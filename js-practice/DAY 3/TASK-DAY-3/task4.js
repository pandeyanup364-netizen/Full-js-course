// 1. Update age from 25 to 26 immutably
const person = { name: "Ram", age: 25 };

const updatedPerson = {
  ...person,
  age: 26
};

console.log(updatedPerson);

// 2. Add a new hobby immutably
const user = {
  name: "Sita",
  hobbies: ["Reading", "Gaming"]
};

const updatedUser = {
  ...user,
  hobbies: [...user.hobbies, "Traveling"]
};

console.log(updatedUser);

// 3. Remove the last element from an array immutably
const numbers = [10, 20, 30, 40];

const newNumbers = numbers.slice(0, -1);

console.log(newNumbers);

// 4. Replace the second element immutably
const fruits = ["Apple", "Banana", "Orange"];

const updatedFruits = [
  fruits[0],
  "Mango",
  ...fruits.slice(2)
];

console.log(updatedFruits);

// 5. Change nested address.city immutably
const profile = {
  name: "Hari",
  address: {
    city: "Kathmandu",
    country: "Nepal"
  }
};

const updatedProfile = {
  ...profile,
  address: {
    ...profile.address,
    city: "Pokhara"
  }
};

console.log(updatedProfile);

// 6. Add a new key-value pair immutably
const book = {
  title: "JavaScript"
};

const updatedBook = {
  ...book,
  author: "John Doe"
};

console.log(updatedBook);

// 7. Remove deletedAt property immutably
const post = {
  id: 1,
  title: "Hello",
  deletedAt: "2025-01-01"
};

const { deletedAt, ...newPost } = post;

console.log(newPost);

// 8. Merge two arrays immutably
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const mergedArray = [...arr1, ...arr2];

console.log(mergedArray);

// 9. Merge two objects immutably
const obj1 = { name: "Ram" };
const obj2 = { age: 20 };

const mergedObject = {
  ...obj1,
  ...obj2
};

console.log(mergedObject);

// 10. Update object in array by id immutably
const users = [
  { id: 1, name: "Ram" },
  { id: 2, name: "Sita" },
  { id: 3, name: "Hari" }
];

const updatedUsers = users.map(user =>
  user.id === 2
    ? { ...user, name: "Gita" }
    : user
);

console.log(updatedUsers);