export type DepartmentStatus = "Active" | "Inactive";
export default class Department {
    departmentId: number;
    departmentName: string;
    location: string;
    status: DepartmentStatus;
    constructor(departmentId: number, departmentName: string, location: string, status: DepartmentStatus);
    displayDepartment(): void;
}
//# sourceMappingURL=Department.d.ts.map