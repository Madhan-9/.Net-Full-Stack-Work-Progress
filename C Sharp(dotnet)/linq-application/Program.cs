// ﻿int[] arr = { 10, 20, 30, 40, 50, 60 };
// var result = from n in arr
//              where n > 15
//              select n;
// foreach (var item in result)
// {
//     Console.Write($"{item} ");
// }
// Console.WriteLine("\n -------Method Syntax----------\n");
// int[] arr1 = { 1, 2, 3, 4, 5, 50, 213, 54, 3, 233 };
// var result1 = arr1.Where(n => n > 15);

// foreach (var item in result1)
// {
//     Console.Write($"{item} ");
// }

// Console.Write("\n");
// List<int> ls = new() { 10, 20, 40, 50, 80 };
// List<int> res1 = ls.Where(n => n >= 20 && n <= 50).ToList();

// Console.WriteLine(string.Join(",", res1));


// var res2 = arr.Where(x => x >= 20 && x <= 10000).Select(n => n * n);
// Console.WriteLine(string.Join(",", res2));




// int[] numbers = { 10, 20, 03, 40, 50 };
// Console.WriteLine(numbers.Sum());
// Console.WriteLine(numbers.Count());
// Console.WriteLine(numbers.Average());
// Console.WriteLine(numbers.Min());
// Console.WriteLine(numbers.Max());



// List<Movie> movies = new List<Movie>()
// {
//     new Movie{ActorsDetails=new Actors{ActorName="A",CoActorName="B"},Title="Reality", Rating=9.5, Genre="Drama"},
//     new Movie{ActorsDetails=new Actors{ActorName="B",CoActorName="C"},Title="RRR", Rating=8.5, Genre="Action"},
//     new Movie{ActorsDetails=new Actors{ActorName="A",CoActorName="B"},Title="bahubali", Rating=9.9, Genre="Action"},
//     new Movie{ActorsDetails=new Actors{ActorName="A",CoActorName="B"},Title="King", Rating=7.5, Genre="Action"},
//     new Movie{ActorsDetails=new Actors{ActorName="A",CoActorName="B"},Title="AOT", Rating=10, Genre="Drama"},
//     new Movie{ActorsDetails=new Actors{ActorName="A",CoActorName="B"},Title="Bass", Rating=5.5, Genre="Comedy"},
// };

// var res4=movies.Where(m => m.Rating > 8).OrderByDescending(m => m.Rating).SelectMany(m => m.Title);


// Console.WriteLine(string.Join(",",res4));






using System.Threading.Tasks.Dataflow;

List<Movie> movies = new List<Movie>()
{
    new Movie{ActorsDetails=new Actors{ActorName="A",CoActorName="B"},Title="Reality", Rating=9.5, Genre="Drama"},
    new Movie{ActorsDetails=new Actors{ActorName="B",CoActorName="C"},Title="RRR", Rating=8.5, Genre="Action"},
    new Movie{ActorsDetails=new Actors{ActorName="A",CoActorName="B"},Title="bahubali", Rating=9.9, Genre="Action"},
    new Movie{ActorsDetails=new Actors{ActorName="A",CoActorName="B"},Title="King", Rating=7.5, Genre="Action"},
    new Movie{ActorsDetails=new Actors{ActorName="A",CoActorName="B"},Title="AOT", Rating=10, Genre="Drama"},
    new Movie{ActorsDetails=new Actors{ActorName="A",CoActorName="B"},Title="Bass", Rating=5.5, Genre="Comedy"},
};

// var res4 = movies.Where(m => m.Rating > 8).OrderByDescending(m => m.Rating).Select(m => $"{m.Title} - {m.ActorsDetails.ActorName} - {m.ActorsDetails.CoActorName}");


// Console.WriteLine(string.Join("\n",res4));

// List<int> no=new() {10,20,30,40,50,60};
// var res5=no.Where (x=> x > 30) .ToList();
// no.Add(600);
// no.Add(55);
// Console.WriteLine(string.Join(",", res5));



// async Task DownloadFile()
// {
//     Console.WriteLine("Downloading Stated");
//     for(int i = 0;i <= 20; i++)
//     {
//         await Task.Delay(5000);

//         Console.WriteLine(i);
//         }
//         Console.WriteLine("Downloading Completed");
// }

// Task task = DownloadFile();
// Console.WriteLine("Performing other operations");
// await task;
// Console.WriteLine(task);



// var groups = movies.GroupBy(m => m.Genre);
// foreach (var items in groups)
// {
//     Console.WriteLine($"{items.Key}");
//     foreach (var movie in items)
//     {
//         Console.WriteLine("" +movie.Title);
//         }
// }

// var res6 = movies.GroupBy(m => m.Genre).Select(g => new {Genre = g.Key,TotalMovies = g.Count(),MaxRatings = g.Max(x=>x.Rating)});
// foreach(var item in res6)
// {
//     Console.WriteLine($"{item.Genre} - {item.TotalMovies} - {item.MaxRatings}");
// }

int[] arr2 = {10,20,30,40,10,20,10,30,50,60,10};
var res7 = arr2.GroupBy(m=>m).Select(x=>new {TotalCount = x.Count(),No=x.Key}).ToList();
foreach (var item in res7)
{
    Console.WriteLine($"{item.No} - {item.TotalCount}" );
}

var movieRating = movies.FirstOrDefault(x=>x.Rating>10);
Console.WriteLine($"{movieRating?.Rating}-{movieRating?.Title??"Movie not found"}");


int[] arr4 = {1,2,3,4,5,5,6,6,7,8,9,9,1,2,2,3,4,5,6,7};
var UniqueElements = arr4.Select(m=>m).Distinct();
Console.WriteLine(string.Join(",",UniqueElements));
var UniqueElementsOnCondition = arr4.DistinctBy(m=>m<10);
Console.WriteLine(string.Join(",",UniqueElementsOnCondition));

int pageNo = 2;
int PageSize = 2;
int[] arr8 = {1,2,3,4,5,6,7,8};
var paginationElements = arr8.Skip((pageNo-1)*PageSize).Take(PageSize).ToList();
Console.WriteLine(string.Join(",",paginationElements));