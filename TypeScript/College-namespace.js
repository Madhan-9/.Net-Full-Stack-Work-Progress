"use strict";
var CollegeManagementSystem;
(function (CollegeManagementSystem) {
    class Students {
        studentDetails;
        constructor(studentDetails) {
            this.studentDetails = studentDetails;
        }
        getStudentDetails() {
            return this.studentDetails;
        }
    }
    CollegeManagementSystem.Students = Students;
    class Teacher {
        teacherDetails;
        constructor(teacherDetails) {
            this.teacherDetails = teacherDetails;
        }
        getTeacherDetails() {
            return this.teacherDetails;
        }
    }
    CollegeManagementSystem.Teacher = Teacher;
    function collegeDetails() {
        console.log("...Welcome to SRGEC");
    }
    CollegeManagementSystem.collegeDetails = collegeDetails;
})(CollegeManagementSystem || (CollegeManagementSystem = {}));
let std1 = new CollegeManagementSystem.Students({ name: "madhan", age: 21, branch: "IT", email: "madhan@gmail.com", rollNo: "12K5" });
console.log(std1.getStudentDetails());
let tech1 = new CollegeManagementSystem.Teacher({ name: "akbar", phone: 1234567890, address: "ongole", salary: 123445, email: "akbar@gmail.com", role: "ast" });
console.log(tech1.getTeacherDetails());
