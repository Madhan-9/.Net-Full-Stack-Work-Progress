// // using System.Security.Authentication;
// // using Company.model;

// // Student s1 = new Student("Madhan","madhan@gmail.com",21);
// // s1.DisplayDetails();
// // s1.Study();
// // s1.writeExam();
// // Staff t1 = new Staff("ravi","ravi@gmail.com",30);
// // t1.teach();
// // t1.evaluate();
// // Principle p1 = new Principle("Kumar","principle@gmail.com",50);
// // p1.DisplayDetails();
// // p1.manageCollege();





// // // Person p1 = new Person();
// // // p1.DisplayDetails();

// // // Student s1 = new Student();
// // // s1.Study();
// // // s1.writeExam();

// // // Staff st1 = new Staff();
// // // st1.evaluate();
// // // st1.teach();

// // // Principle pr1 = new Principle();
// // // pr1.DisplayDetails();
// // // pr1.manageCollege();


// // // new College();


// // // Console.WriteLine(College.uName);
// // // Console.WriteLine(College.address);
// // //  College c1  = new College();
// // //  c1.testMethod();




// // // Employee emp1 = new Company.model.Employee(empName:"Madhan",empId:120,salary:56700);
// // // emp1.display();


// // class Account
// // {
// //     public required string AccountHolderName;
// //     private double balance;
// //     protected int accountNumber;
// //     internal required string branch;
// //     protected required internal string bankName;
// //     private protected string accountType;
// // }


// Child chi=new Child(25, "roja");
// ch1.display("Bangalore");
// ch1.display("Vijayawada");


// class Parent
// {

// public int age;

// public string name;

// public Parent(int age, string name)
// this.age age;
// this.name = name;
// }


// class Child:Parent
// {

// public Child(int a, string n) base(a, n) { }

// public override void display (string address)
// {
// base.display(address);
// Console.WriteLine("Parent Class method implemented");
// }
// // }
// UpiPayment p1 = new UpiPayment();
// p1.pay(2566);

// interface IPayment
// {
//     void pay (double amount);
// }

// class UpiPayment: IPayment
// {
//     public void pay (double amount)
// {
//         Console.WriteLine($"Amount: {amount}");
//         }
// }

//record calling
// Bank b1 = new Bank("Madhan",657473882821,"durgi");
// Console.WriteLine(b1.name);
// Console.WriteLine(b1.accountNo);
// Console.WriteLine(b1.branch);

// //Struct calling
// Point p1 = new Point(122,156);
 // Point pt2 = pt1;
 // pt2.X = 520;
// p1.Display();
// p2.Display();


using System.Net.Sockets;
using System.Runtime.CompilerServices;

//tuple
// var student = (101,"madhan",12.12);
// Console.WriteLine(student);

//names Tuples
// var cDetails = (id:101,name:"SRGEC",address:"AP");
// Console.WriteLine(cDetails.id);
// cDetails.id = 500;
// Console.WriteLine(cDetails.id);
// Console.WriteLine(cDetails.name);
// Console.WriteLine(cDetails.address);

//tuple  returning multiple types
// handle custom exception

CheckVoterEligibility a1 = new CheckVoterEligibility();
a1.checkAge(11);

try
{
    a1.checkAge(5);
}
catch (AgeInValidExeption)
{
    Console.WriteLine("Age not found Exception handled");
}


// //Exception Handling
// try {
//     Console.WriteLine("Enter any number:");
//     int.TryParse(Console.ReadLine(),out int number);
//     int num = 10/number;
//     Console.WriteLine(num);
// }
// catch (DivideByZeroException e)
// {
//     Console.WriteLine($"Handled:{e.StackTrace}");
// }