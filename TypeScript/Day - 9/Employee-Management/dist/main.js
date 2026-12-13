"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_js_1 = __importDefault(require("./models/Employee.js"));
const Department_js_1 = __importDefault(require("./models/Department.js"));
const Manager_js_1 = require("./models/Manager.js");
const EmployeeService_js_1 = require("./services/EmployeeService.js");
let companyName = "ABC Technologies";
let totalEmployees = 3;
let isCompanyActive = true;
let employeeNames = [
    "Madhan",
    "sivaji",
    "Priya"
];
let company = {
    name: "ABC Technologies",
    location: "Hyderabad"
};
let employmentType = "Permanent";
function calculateAnnualSalary(monthlySalary) {
    return monthlySalary * 12;
}
console.log("Company Name:", companyName);
console.log("Total Employees:", totalEmployees);
console.log("Company Active:", isCompanyActive);
console.log("Company Location:", company.location);
console.log("Employee Names:", employeeNames);
console.log("Employment Type:", employmentType);
console.log("Annual Salary:", calculateAnnualSalary(50000));
let departmentStatus = "Active";
const department = new Department_js_1.default(101, "Information Technology", "Hyderabad", departmentStatus);
department.displayDepartment();
const employeeService = new EmployeeService_js_1.EmployeeService();
const employeeDetails1 = {
    employeeId: 101,
    name: "Madhan",
    email: "madhan@gmail.com",
    salary: 50000,
    department: "IT",
    employmentType: "Permanent",
    phone: "9876543210"
};
const employee1 = new Employee_js_1.default(employeeDetails1);
const employeeDetails2 = {
    employeeId: 102,
    name: "sivaji",
    email: "sivaji@gmail.com",
    salary: 40000,
    department: "HR",
    employmentType: "Contract"
};
const employee2 = new Employee_js_1.default(employeeDetails2);
employeeService.addEmployee(employee1);
employeeService.addEmployee(employee2);
employeeService.updateSalary(101, 60000);
employeeService.displayEmployees();
const invalidEmployee = new Employee_js_1.default({
    employeeId: 0,
    name: "",
    email: "",
    salary: 20000,
    department: "Testing",
    employmentType: "Intern"
});
employeeService.addEmployee(invalidEmployee);
const managerDetails = {
    employeeId: 103,
    name: "Priya",
    email: "priya@gmail.com",
    salary: 80000,
    department: "IT",
    employmentType: "Permanent"
};
const manager = new Manager_js_1.Manager(managerDetails, 5);
manager.displayManagerDetails();
console.log("Total Employees:", employeeService.getEmployeeCount());
//# sourceMappingURL=main.js.map