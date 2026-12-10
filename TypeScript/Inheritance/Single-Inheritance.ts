// SINGLE INHERITANCE...
class Demo {
    title:string="Demo Super Class";
    display():void {
        console.log("This is the Display function Present in sub class ")
    }
}

class Test extends Demo {
    testMethod():void {
        console.log("This is test Method Present in sub class");
    }
}


let t1 = new Test();
t1.display();
t1.testMethod();
console.log(t1.title);

