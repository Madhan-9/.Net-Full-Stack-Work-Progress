"use strict";
// SINGLE INHERITANCE...
class Demo {
    title = "Demo Super Class";
    display() {
        console.log("This is the Display function Present in sub class ");
    }
}
class Test extends Demo {
    testMethod() {
        console.log("This is test Method Present in sub class");
    }
}
let t1 = new Test();
t1.display();
t1.testMethod();
console.log(t1.title);
