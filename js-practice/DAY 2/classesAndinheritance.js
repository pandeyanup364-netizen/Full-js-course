// sintax
class car{
    // constructer: initial setup for the class
    constructor(brand, color, price, name){
        this.brand = brand;
        this.color = color;
        this.price = price;
        this.name = name;
    }
    // feature / method
    start(){
        console.log(`${this.name} has started`);
    }  
    horn(){
        console.log(` the car, ${this.name} sounds like peep peep. It price is ${this.price} dollars and has ${this.color} color`);
    }

}
// creatiing instance or object of car 
let fordObj = new  car("FORD", "RED", 25000, "Mustang");
console.log( "ford car brand:", fordObj.brand);
let bydObj = new  car("BYD", "WHITE", 20000, "Han");
console.log( "BYD car brand:", bydObj.name);
fordObj.start();
fordObj.horn();




