namespace CollegeManagementSystem {
    interface StudentType {
        name:string;
        age:number;
        branch:string;
        email:string;
        rollNo:string;

    }
    interface TeacherType {
        name:string;
        phone:number;
        salary:number;
        email:string;
        role:string;
        address:string;

    }
    export class Students {
        studentDetails: StudentType ;
        constructor(studentDetails:StudentType){
            this.studentDetails = studentDetails
        }
        public getStudentDetails(): StudentType {
            return this.studentDetails
        }
    }
    export class Teacher {
        teacherDetails: TeacherType;
        constructor(teacherDetails: TeacherType) {
            this.teacherDetails = teacherDetails;
        }
        getTeacherDetails(): TeacherType {
            return this.teacherDetails;
        }
    }
    export function collegeDetails() {
        console.log("...Welcome to SRGEC");
    }
}

let std1 = new CollegeManagementSystem.Students({name:"madhan",age:21,branch:"IT",email:"madhan@gmail.com",rollNo:"12K5"});
console.log(std1.getStudentDetails());

let tech1 = new CollegeManagementSystem.Teacher({name:"akbar",phone:1234567890,address:"ongole",salary:123445,email:"akbar@gmail.com",role:"ast"});
console.log(tech1.getTeacherDetails());