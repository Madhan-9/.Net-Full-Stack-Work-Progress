// class Employee
// {
//     string name;
//     int age;
//     long phoneNo;
//     string email;



//     public Employee(string name, int age, long phoneNo, string email)
//     {
//         this.name = name;
//         this.age = age;
//         this.phoneNo = phoneNo;
//         this.email = email;
//     }
//     public void displayDetails()
//     {
//         Console.WriteLine($"name:{name},Email:{email},Age:{age},PhoneNo:{phoneNo}");
//     }
// }

// Constructor Chaining
class Student
{
    public Student():this(100)
    {
        Console.WriteLine("Default Constructor..");
    }
    public Student(int id):this(100,"madhan")
    {
        Console.WriteLine(id);
    }
    public Student(int id,string name)
    {
        Console.WriteLine($"Id:{id} , Name:{name}");
    }
}