
//MULTILEVEL INHERITANCE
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

class Project extends Test {
    projectProperties():void {
        let t2 = new Project();
         t2.display();
         t2.testMethod();
         this.display();
        this.testMethod();
        console.log("This is project properties method on the subclass")
    }
}
let t1 = new Project();  
t1.projectProperties();
t1.display();
t1.testMethod();
console.log(t1.title);