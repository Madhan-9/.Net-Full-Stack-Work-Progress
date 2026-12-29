// Console.WriteLine("Hello, World!");

// // in parameters
// void displayDetails( in string name,in int age) {
//     Console.WriteLine(name);
//     Console.WriteLine(age);
// }
// string n = "madhan";
// int a = 21;
// displayDetails(in n,in a);

// //Named Arguments
// void displayEmpDetails(string name,string email,int age)
// {
//     Console.WriteLine($"Name:{name} Email:{email} Age:{age}");

// }
// displayEmpDetails(name:"madhan",email:"madhan@gmail.com",age:21);
// displayEmpDetails(email:"madhan@gmail.com",name:"madhan",age:21);
// displayEmpDetails(age:21,email:"madhan@gmail.com",name:"madhan");

//Params Parameters

// void Sum(params int[] arr)
// {
//     int sum = 0;
//     foreach(int a in arr)
//     {
//         sum += a;
//     }
// }
// Sum(50,50,60);
// Sum(50,70,80,90,20);
// Sum(10,'c');
// Sum(10,20,30,40,50);
// Sum(50,50,60);



// void Sum1(out int sum,params int[] arr)
// {
//     sum = 0;
//     foreach (int a in arr)
//     {
//         sum += a;
//     }
// }
// Sum1(out int t1,50,'s');
// Sum1(out int t2,10,20,40,50);
// Sum1(out int t3,1,2,3,4,5,6,7,76,8,9);
// Console.WriteLine(t1);
// Console.WriteLine(t2);
// Console.WriteLine(t3);

//optional parameters
// void Greet(string name="Guest")
// {
//     Console.WriteLine($"Welcome {name}");
// }
// Greet();
// Greet("Madhan");


//Non - Static Method
// Details d1 = new Details();



//Method Overloading
// class MethodOverloading
// {
//     internal static void SendMsg()
//     {
//         Console.WriteLine("User Sending msg...");
//     }

//     internal static void SendMsg(string address, int num)
//     {
//         Console.WriteLine($"User Sending number msg to {address}: {num}");
//     }

//     internal static void SendMsg(int num, string name)
//     {
//         Console.WriteLine($"User Sending both number: {num} and name: {name} in msg...");
//     }

//     static void Main()
//     {
//         MethodOverloading.SendMsg();

//         MethodOverloading.SendMsg("Hyderabad", 12345);

//         MethodOverloading.SendMsg(123, "Madhan");
//     }
// }


// Child c1 = new Child();
// c1.Display();

//Implicit TypeCasting / Internal TypeCasting
byte b = 20;
int i = b;
char ch = 'a';
int c = ch;
double d = 5366624576878.12;
int dNum = (int)d;
Console.WriteLine(d);
Console.WriteLine(dNum);
Console.WriteLine(i);
Console.WriteLine(c);

Console.WriteLine($"Size of the Int:{sizeof(int)}");
Console.WriteLine($"Size of the Byte:{sizeof(byte)}");
Console.WriteLine($"Size of the char:{sizeof(char)}");



