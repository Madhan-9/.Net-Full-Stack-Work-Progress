"use strict";
class MainClass {
    AtmPin = null;
    constructor(AtmPin) {
        this.AtmPin = AtmPin;
    }
    static test(name, age) {
        console.log(name);
        console.log(age);
    }
}
let a1 = new MainClass(12345);
console.log(a1.AtmPin);
MainClass.test("madhan", 21);
