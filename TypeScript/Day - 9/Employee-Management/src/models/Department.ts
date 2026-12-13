export type DepartmentStatus = "Active" | "Inactive";
export default class Department {
    departmentId: number;
    departmentName: string;
    location: string;
    status: DepartmentStatus;

    constructor(
        departmentId: number,
        departmentName: string,
        location: string,
        status: DepartmentStatus
    ) {
        this.departmentId = departmentId;
        this.departmentName = departmentName;
        this.location = location;
        this.status = status;
    }
    displayDepartment(): void {
        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);
        console.log("Location:", this.location);
        console.log("Status:", this.status);
    }
}
