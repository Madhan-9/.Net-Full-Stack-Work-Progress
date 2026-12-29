class Person
{
    public string name;
    // public string Name
    // {
    //     get
    //     {
    //         return name;
    //     }
    // }
    public string email;
    public int age;

    public Person(string name, string email, int age)
    {
        this.name = name;
        this.email = email;
        this.age = age;
    }

    public void DisplayDetails()
    {
        Console.WriteLine($"Name:{name},Email:{email},Age:{age}");
    }
}

class Student:Person
{

    public Student(string? name,string? email,int age):base(name, email, age)
    {
        
    }
    public void Study()
    {
        Console.WriteLine($"{name} studying for the exam");
   
    }
    public void writeExam()
    {
        Console.WriteLine($"{name} writes the exam");
    }
}

class Staff:Person
{
    public Staff(string? name,string? email,int age):base(name, email, age)
    {
        
    }

    public void teach()
    {
        Console.WriteLine($"{name} is teaching Dotnet");
   
    }
    public void evaluate()
    {
        Console.WriteLine($"{name} is evaluates the student performance");
    }
}

class Principle:Person
{
    public Principle(string? name,string? email,int age):base(name, email, age)
    {
        
    }

    public void manageCollege()
    {
        Console.WriteLine($"{name} manages the College");
   
    }
}