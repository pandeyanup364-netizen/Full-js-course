// 1. repeat(action, times)
function repeat(action, times) {
  for (let i = 0; i < times; i++) {
    action();
  }
}

repeat(() => console.log("Hello"), 3);

// 2. operate(arr, fn)
function operate(arr, fn) {
  return arr.map(fn);
}

console.log(operate([1, 2, 3], num => num * 2));

// 3. filterBy(arr, conditionFn)
function filterBy(arr, conditionFn) {
  return arr.filter(conditionFn);
}

console.log(filterBy([1, 2, 3, 4, 5], num => num > 3));

// 4. logger(fn)
function logger(fn) {
  return function (...args) {
    console.log("before");
    const result = fn(...args);
    console.log("after");
    return result;
  };
}

const greet = logger(name => `Hello ${name}`);
console.log(greet("Ram"));

// 5. createAdder(x)
function createAdder(x) {
  return function (y) {
    return x + y;
  };
}

const add5 = createAdder(5);
console.log(add5(10)); // 15

// 6. sortBy(arr, key)
function sortBy(arr, key) {
  return [...arr].sort((a, b) => {
    if (a[key] > b[key]) return 1;
    if (a[key] < b[key]) return -1;
    return 0;
  });
}

const users = [
  { name: "Hari", age: 25 },
  { name: "Ram", age: 20 },
  { name: "Sita", age: 22 }
];

console.log(sortBy(users, "age"));

// 7. pipeline(...functions)
function pipeline(...functions) {
  return function (value) {
    return functions.reduce((acc, fn) => fn(acc), value);
  };
}

const process = pipeline(
  num => num * 2,
  num => num + 5,
  num => num - 1
);

console.log(process(10)); // 24

// 8. withTax(taxRate)
function withTax(taxRate) {
  return function (price) {
    return price + price * taxRate;
  };
}

const addVat = withTax(0.13);
console.log(addVat(100)); // 113

// 9. debounce(fn, delay)
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

const search = debounce(text => {
  console.log("Searching:", text);
}, 500);

// search("apple");

// 10. memoize(fn)
function memoize(fn) {
  const cache = {};

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache[key]) {
      console.log("From Cache");
      return cache[key];
    }

    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

const square = memoize(num => {
  console.log("Calculating...");
  return num * num;
});

console.log(square(5)); // Calculating...
console.log(square(5)); // From Cache