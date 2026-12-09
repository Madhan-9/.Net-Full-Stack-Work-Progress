abstract class Person {
    name?: string;
    age?: number;
    email?: string;

    constructor(name: string, age: number, email: string) {
        this.name=name;
        this.age=age;
        this.email=email;
    }
    abstract displayDetails(): void;
}

class Student extends Person {
    constructor(name: string, age: number, email: string) {
        super(name, age, email)
    }
    displayDetails(): void {
        console.log("Name : ", this.name);
        console.log("Email : ", this.email);
        console.log("Age : ", this.age);
    }
    study():void{
        console.log(`${this.name} studied Well...`);
    }
    writeExam(){
        console.log(`${this.name} done there Exam...`);
    }
}

class Staff extends Person {
    constructor(name: string, age: number, email: string) {
        super(name, age, email);
    }
    displayDetails(): void {
        console.log("Name: ", this.name);
        console.log("Email: ", this.email);
        console.log("Age: ", this.age);
    }
    teach(): void {
        console.log(`${this.name} is teaching students...`);
    }
    evaluate(): void {
        console.log(`${this.name} is evaluating students...`);
    }
}

class Principle extends Person {
    constructor(name: string, age: number, email: string) {
        super(name, age, email);
    }
    displayDetails(): void {
        console.log("Name: ", this.name);
        console.log("Email: ", this.email);
        console.log("Age: ", this.age);
    }
    manageCollege(): void {
        console.log(`${this.name} is managing the college...`);
    }
}

 let std1=new Student("madhan",21,"madhan@gmail.com");
 std1.displayDetails()
 std1.study()
 std1.writeExam()

 let std2=new Student("akbar",22, "akbar@gmail.com")
 std2.displayDetails();
 std2.study();
 std2.writeExam()

let staff1 = new Staff("sobhan", 30, "sobhan@gmail.com");
staff1.displayDetails();
staff1.teach();
staff1.evaluate();



let principle1 = new Principle("Kumar", 50, "kumar@gmail.com");

principle1.displayDetails();
principle1.manageCollege();