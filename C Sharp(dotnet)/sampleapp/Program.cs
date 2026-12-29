// Console.WriteLine(new ConditionalStatements.Marks().displayMarks(105));
// namespace ConditionalStatements
// {
//     class Marks
//     {
//         public string displayMarks(int Marks)
//         {
//             string name = Marks switch
//             {
//                 <= 0 or >= 100 => "Invalid Marks",
//                 >=90=>"S - Grade",
//                 >=80=>"A - Grade",
//                 >=70=>"B - Grade",
//                 >=60=>"C - Grade",
//                 >=50=>"D - Grade",
//                 >=40=>"E - Grade",
//                 _=>"Fail",             
//             };
//             return name;
//         }
//     }
// }


// namespace ConditionalStatements
// //tortach
// 6 references
// class Skills
// {
// 1 reference
// public static void displaySkills()
// Skills str1 = new Skills();
// Chat Ctrl+L Edit Ctrl+I
// Skills str2 = new Skills();
// Console.WriteLine($"*****{str1 == str2}*********");
// Console.WriteLine(str1.Equals(str2));
// Console.WriteLine(Skills. Reference Equals(str1, str2));
// string[] skills = ["Html", "CSS", "JS", "Angular ", ".net", "ASP.NET"];
// }
// }



// MethodExample.Display.getDetails();
// namespace MethodExample
// {
//     class Display
//     {
//         static Dictionary<string,string>? stdDetails;
//         public static void getDetails()
//         {
//             stdDetails?.Add("name","madhan");
//             stdDetails?.Add("rollno","23481A12K5");
//             Console.WriteLine(stdDetails?.TryGetValue("name", out string n));
//         } 
//     }
// }


//   Employee e1 = new Employee(name:"madhan",email:"madhan@gmail.com",age:21,phoneNo:9273612345);
//   e1.displayDetails();

//  Student s1 = new Student();

User u1 = new User("gudlavalleru","AP",25000,5000);
u1.Name = "Madhan";
u1.Email = "madhan@gmail.com";
Console.WriteLine($"Name:{u1.Name},Email:{u1.Email},Address:{u1.Address},State:{u1.State}");
u1.Password = "madhan@123";
Console.WriteLine(".......Updated password user details.........");
Console.WriteLine($"Name:{u1.Name},Email:{u1.Email},Address:{u1.Address},State:{u1.State}, TotalSal:{u1.totalSalatry},Password:{u1.Password}");