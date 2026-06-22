// =====================================
// 10 Tasks: Classes & Inheritance
// =====================================


// Task 1 & 2: Create class Vehicle and add constructor
class Vehicle {
    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }

    // Task 3: Add method drive()
    drive() {
        console.log(`${this.brand} ${this.model} is driving`);
    }
}


// Create object of Vehicle
let car1 = new Vehicle("Toyota", "Corolla");
car1.drive();



// Task 4: Extend class Bike from Vehicle
class Bike extends Vehicle {

    // Task 5: Override drive()
    drive() {
        console.log(`${this.brand} ${this.model} bike is riding`);
    }
}


// Create object of Bike
let bike1 = new Bike("Yamaha", "R15");
bike1.drive();



// Task 6: Create class Student
class Student {
    constructor(name, age, marks) {
        this.name = name;
        this.age = age;

        // Task 7: Add marks property
        this.marks = marks;
    }

    showInfo() {
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`Marks: ${this.marks}`);
    }
}


// Create object of Student
let student1 = new Student("Binod", 20, 85);
student1.showInfo();



// Task 8: Inherit class Programmer from Student
class Programmer extends Student {
    constructor(name, age, marks, language) {

        // Task 9: Call parent constructor using super()
        super(name, age, marks);

        this.language = language;
    }

    showProgrammer() {
        console.log(`${this.name} programs in ${this.language}`);
    }
}


// Create object of Programmer
let programmer1 = new Programmer("Binod", 20, 90, "JavaScript");
programmer1.showInfo();
programmer1.showProgrammer();



// Task 10: Create multiple child classes

// Child class Teacher
class Teacher extends Student {
    constructor(name, age, marks, subject) {
        super(name, age, marks);
        this.subject = subject;
    }

    teach() {
        console.log(`${this.name} teaches ${this.subject}`);
    }
}


// Child class Designer
class Designer extends Student {
    constructor(name, age, marks, tool) {
        super(name, age, marks);
        this.tool = tool;
    }

    design() {
        console.log(`${this.name} uses ${this.tool} for designing`);
    }
}


// Create objects
let teacher1 = new Teacher("Ram", 35, 95, "Math");
teacher1.showInfo();
teacher1.teach();

let designer1 = new Designer("Sita", 24, 88, "Figma");
designer1.showInfo();
designer1.design();