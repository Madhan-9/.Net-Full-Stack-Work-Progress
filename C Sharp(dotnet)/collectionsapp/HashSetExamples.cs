using System.Security.Cryptography;

class HashExample
{
    public void display()
    {
        HashSet<object> h1 = new();
        h1.Add(10);
        h1.Add(20);
        h1.Add(30);
        h1.Add(true);
        h1.Add("java");
        h1.Add(null);
        h1.Add(false);
        h1.Remove(true);
        Console.WriteLine(h1.Count);

     foreach (object s in h1)
        {
            Console.WriteLine(s);
        }   
        h1.Clear();
    }
}