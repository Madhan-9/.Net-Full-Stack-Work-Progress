using System.Collections.Generic;
using  System.Security.Cryptography;

ProgramClass p1 = new ProgramClass();
p1.order();





//Expression Lambda
// Func<int,int,int> add = (a,b) => a+b;
// Console.WriteLine(add(100,20));


// Laptop l1 = new Laptop();
// l1.Notify();

// MainClass m1 = new MainClass();
// m1.performOperation();



// ArrayList<string> al1 = new ArrayList<string>();
// al1.push("html");
// al1.push("CSS");
// al1.push("JS");
// al1.push("Node JS");
// al1.push(".NET");
// Console.WriteLine("\n");
// al1.display();
// Console.WriteLine("\n");




// StackExample stack

// HashSet<int> a = new(){10,20,30};
// HashSet<int> b = new(){30,40,50};
// a.UnionWith(b);



// User u1 = new User(101,"madhan","madhan@gmail.com",9836427181,"Palnadu");
// User u2 = new User(102,"akbar","akabar@gmail.com",9843527475,"Gudivada");
// User u3 = new User(103,"rahman","rahman@gmail.com",9875626574,"Guntur");

// Orders o1 = new Orders(1001,101,"shipped","14-10-2026");
// Orders o2 = new Orders(1002,102,"delivered","14-11-2026");
// Orders o3= new Orders(1003,103,"shipped","14-12-2026");

// Dictionary<Orders,User> details = new();
// details.Add(o1,u1);
// details.Add(o2,u2);
// details.Add(o3,u3);

// Console.WriteLine(details[o1]);
// Console.WriteLine(details[o2]);
// Console.WriteLine(details[o3]);
// // Console.WriteLine(details.ContainsKey(u2));
// // Console.WriteLine(details.ContainsKey(u3));
// foreach ( var userOrderDetails in details)
// {
//     Console.WriteLine($"{userOrderDetails.Key},{userOrderDetails.Value}");
// }





// // ListExample le =  new ListExample();
// // le.displayList();

// MovieDetails m1 = new MovieDetails("peddi",220,"5-7-2026");
// MovieDetails m2 = new MovieDetails("RRR",200,"5-1-2026");
// MovieDetails m3 = new MovieDetails("AOT",200,"5-3-2026");
// MovieDetails m4 = new MovieDetails("Reality",200,"21-8-2026");
// MovieDetails m5 = new MovieDetails("pushpa",250,"7-9-2026");
// MovieDetails m6 = new MovieDetails("OM",300,"10-10-2026");
// List<MovieDetails> movieList = new();
// movieList.Add(m1);
// movieList.Add(m2);
// movieList.Add(m3);
// movieList.Add(m4);
// movieList.Add(m5);
// movieList.Add(m6);

// foreach (MovieDetails movie in movieList)
// {
//     Console.WriteLine($"Name:{movie.name},Price:{movie.price},ReleaseDate:{movie.releaseDate}");
// }

// record MovieDetails(string name,double price,string releaseDate);
