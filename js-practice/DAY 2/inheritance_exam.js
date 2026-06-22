class Vehicle{
    constructor(name){
        this.name = name;
    }
    move(){
        console.log(`Vehicle ${this.name} can move`);     
    }
    display(){
        console.log(`Vehicle name is ${this.name}`);
    }

}
// inheritance Vechicle class
class car extends Vehicle{
    constructor(name){
        // providinf value to the parent  constructor
        super(name);
        this.color = "red";
    }
    start(){
        console.log(`Car ${this.name} has started`);
    }
    display(){
        console.log(`Car name is ${this.name}`);
    }
}
let fordObj = new car("Mustang", "red");
fordObj.move();
fordObj.start();
fordObj.display();