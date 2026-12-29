namespace Company.model
{
    public class Employee
    {
        int EmpId;
        string EmpName;
        double salary;

        public Employee(int empId, string empName, double salary)
        {
            EmpId = empId;
            EmpName = empName;
            this.salary = salary;
        }

        public void display()
        {
            Console.WriteLine("This is Employee model");
            
            Console.WriteLine($"ID:{EmpId} Name:{EmpName} Salary:{salary}");

        }
    }
}