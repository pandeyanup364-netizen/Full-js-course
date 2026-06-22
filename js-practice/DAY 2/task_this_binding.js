// 1. Object with this
let person = {
  name: "Binod",
  greet() {
    console.log(this.name);
  }
};
person.greet();


// 2. Method in another variable
let hello = person.greet;
hello();


// 3. Fix with bind()
let fixedHello = person.greet.bind(person);
fixedHello();


// 4. Two objects with same method
function intro() {
  console.log(this.name);
}

let user1 = { name: "Ram" };
let user2 = { name: "Sita" };

intro.bind(user1)();
intro.bind(user2)();


// 5. this in click handler
document.getElementById("btn").addEventListener("click", function () {
  console.log(this);
});


// 6. this in strict mode
function check() {
  "use strict";
  console.log(this);
}
check();


// 7. Normal vs arrow
let obj = {
  name: "JS",

  normal() {
    console.log(this.name);
  },

  arrow: () => {
    console.log(this.name);
  }
};

obj.normal();
obj.arrow();


// 8. Nested object
let company = {
  name: "Tech",

  dept: {
    name: "Dev",
    show() {
      console.log(this.name);
    }
  }
};

company.dept.show();


// 9. call()
function sayName() {
  console.log(this.name);
}

let student = { name: "Binod" };
sayName.call(student);


// 10. apply()
function show(city, country) {
  console.log(this.name, city, country);
}

let user = { name: "Binod" };
show.apply(user, ["Kathmandu", "Nepal"]);