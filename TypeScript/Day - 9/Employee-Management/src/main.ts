import Employee, {
    EmployeeDetails,
    EmploymentType
} from "./models/Employee.js";
import Department, {
    DepartmentStatus
} from "./models/Department.js";

import { Manager } from "./models/Manager.js";
import { EmployeeService } from "./services/EmployeeService.js";
let companyName: string = "ABC Technologies";
let totalEmployees: number = 3;
let isCompanyActive: boolean = true;
let employeeNames: string[] = [
    "Madhan",
    "sivaji",
    "Priya"
];

let company: {
    name: string;
    location: string;
} = {
    name: "ABC Technologies",
    location: "Hyderabad"
};

let employmentType: EmploymentType = "Permanent";
function calculateAnnualSalary(monthlySalary: number): number {
    return monthlySalary * 12;
}

console.log("Company Name:", companyName);
console.log("Total Employees:", totalEmployees);
console.log("Company Active:", isCompanyActive);
console.log("Company Location:", company.location);
console.log("Employee Names:", employeeNames);
console.log("Employment Type:", employmentType);

console.log(
    "Annual Salary:",
    calculateAnnualSalary(50000)
);

let departmentStatus: DepartmentStatus = "Active";

const department = new Department(
    101,
    "Information Technology",
    "Hyderabad",
    departmentStatus
);

department.displayDepartment();
const employeeService = new EmployeeService();

const employeeDetails1: EmployeeDetails = {
    employeeId: 101,
    name: "Madhan",
    email: "madhan@gmail.com",
    salary: 50000,
    department: "IT",
    employmentType: "Permanent",
    phone: "9876543210"
};

const employee1 = new Employee(employeeDetails1);
const employeeDetails2: EmployeeDetails = {
    employeeId: 102,
    name: "sivaji",
    email: "sivaji@gmail.com",
    salary: 40000,
    department: "HR",
    employmentType: "Contract"
};

const employee2 = new Employee(employeeDetails2);
employeeService.addEmployee(employee1);
employeeService.addEmployee(employee2);
employeeService.updateSalary(101, 60000);
employeeService.displayEmployees();


const invalidEmployee = new Employee({
    employeeId: 0,
    name: "",
    email: "",
    salary: 20000,
    department: "Testing",
    employmentType: "Intern"
});

employeeService.addEmployee(invalidEmployee);

const managerDetails: EmployeeDetails = {
    employeeId: 103,
    name: "Priya",
    email: "priya@gmail.com",
    salary: 80000,
    department: "IT",
    employmentType: "Permanent"
};

const manager = new Manager(managerDetails, 5);
manager.displayManagerDetails();
console.log(
    "Total Employees:",
    employeeService.getEmployeeCount()
);
