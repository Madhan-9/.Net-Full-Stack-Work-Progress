function course(target:Function) {
    console.log("Course Decorator executed..");
    console.log("Class Name",target);
    // console.log(target.name);
''

}

@course
export class Subject {
    name:string;
    constructor(name:string) {
        this.name = name;
        console.log("Subject Object created");
    }

}



