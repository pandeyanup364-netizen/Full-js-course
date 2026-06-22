// 1. Multiply Two Numbers
function multiply(a, b) {
  return a * b;
}

// 2. Get Full Name
function getFullName(firstName, lastName) {
  return firstName + " " + lastName;
}

// 3. Check Even Number
function isEven(num) {
  return num % 2 === 0;
}

// 4. Capitalize First Letter
function capitalize(str) {
  return str[0].toUpperCase() + str.slice(1);
}

// 5. Calculate Circle Area
function calculateArea(radius) {
  return 3.14 * radius * radius;
}

// 6. Get Initials
function getInitials(firstName, lastName) {
  return firstName[0].toUpperCase() + "." +
         lastName[0].toUpperCase() + ".";
}

// 7. Fahrenheit to Celsius
function fahrenheitToCelsius(f) {
  return (f - 32) * 5 / 9;
}

// 8. Reverse String
function reverseString(str) {
  return str.split("").reverse().join("");
}

// 9. Find Maximum Number
function findMax(arr) {
  return Math.max(...arr);
}

// 10. Format Date (DD/MM/YYYY)
function formatDate(year, month, day) {
  return (
    String(day).padStart(2, "0") + "/" +
    String(month).padStart(2, "0") + "/" +
    year
  );
}

// Test Outputs
console.log(multiply(5, 4));                     // 20
console.log(getFullName("Dipak", "Shrestha"));   // Dipak Shrestha
console.log(isEven(8));                          // true
console.log(capitalize("javascript"));           // Javascript
console.log(calculateArea(5));                   // 78.5
console.log(getInitials("Dipak", "Shrestha"));   // D.S.
console.log(fahrenheitToCelsius(98.6));          // 37
console.log(reverseString("hello"));             // olleh
console.log(findMax([10, 50, 20, 80, 30]));      // 80
console.log(formatDate(2025, 6, 17));            // 17/06/2025