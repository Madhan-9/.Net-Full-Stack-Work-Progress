let studentName = "Madhan";
let age = 21;
let marks = 90;
console.log("JAVASCRIPT TOKENS");
console.log("Name:", studentName);
console.log("Age:", age);
console.log("Total Marks:", marks + 10);

var collegeName = "SRGEC";
var collegeName = "Gudlavalleru Engineering College";
collegeName = "SRGEC";
console.log("\nVARIABLES");
console.log("VAR:", collegeName);

let semester = 7;
semester = 8;
console.log("LET:", semester);

const department = "Information Technology";
console.log("CONST:", department);

console.log("\nHOISTING");
console.log("VAR before declaration:", a);
var a = 10;
console.log("VAR after declaration:", a);

try {
    console.log(b);
} catch (error) {
    console.log("LET:", error.name);
}
let b = 20;

try {
    console.log(c);
} catch (error) {
    console.log("CONST:", error.name);
}
const c = 30;

console.log("\nDATA TYPES");
let number = 100;
let string = "Madhan";
let boolean = true;
let undefinedValue;
let nullValue = null;
let bigIntValue = 12345678901234567890n;
let symbolValue = Symbol("StudentID");
let student = {
    name: "Madhan",
    age: 21,
    department: "IT"
};
console.log("Number:", typeof number);
console.log("String:", typeof string);
console.log("Boolean:", typeof boolean);
console.log("Undefined:", typeof undefinedValue);
console.log("Null:", typeof nullValue);
console.log("BigInt:", typeof bigIntValue);
console.log("Symbol:", typeof symbolValue);
console.log("Object:", typeof student);

document.getElementById("name").textContent = student.name;
document.getElementById("rollNumber").textContent = "23IT001";
document.getElementById("department").textContent = student.department;
document.getElementById("college").textContent =
    "Seshadri Rao Gudlavalleru Engineering College";
document.getElementById("cgpa").textContent = "9.22";
document.getElementById("year").textContent = "2026-2027";

let students = [
    "Madhan", "Rahul", "Priya", "Kiran", "Sneha",
    "Arjun", "Divya", "Ravi", "Anjali", "Suresh"
];
console.log("\nARRAY METHODS");
console.log("Original Array:", students);
document.getElementById("total").textContent = students.length;
document.getElementById("students").textContent = students.join(", ");

let arr1 = [...students];
arr1.push("Harika");
console.log("push():", arr1);

let arr2 = [...students];
arr2.pop();
console.log("pop():", arr2);

let arr3 = [...students];
arr3.shift();
console.log("shift():", arr3);
let arr4 = [...students];
arr4.unshift("Teja");
console.log("unshift():", arr4);

console.log("slice():", students.slice(1, 4));

let arr6 = [...students];
arr6.splice(2, 2, "Varun");
console.log("splice():", arr6);

console.log("indexOf():", students.indexOf("Priya"));

console.log("includes():", students.includes("Rahul"));

console.log("join():", students.join(", "));

console.log("concat():", students.concat(["Manoj", "Pooja"]));

let arr11 = [...students];
arr11.reverse();
console.log("reverse():", arr11);

let arr12 = [...students];
arr12.sort();
console.log("sort():", arr12);

console.log("forEach():");
students.forEach(function(name) {
    console.log(name);
});

let upperNames = students.map(function(name) {
    return name.toUpperCase();
});
console.log("map():", upperNames);
let filteredNames = students.filter(function(name) {
    return name.length > 5;
});
console.log("filter():", filteredNames);
let foundStudent = students.find(function(name) {
    return name.startsWith("S");
});
console.log("find():", foundStudent);
console.log("\nJavaScript Practical Task Completed!");
