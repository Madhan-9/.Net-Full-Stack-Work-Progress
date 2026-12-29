record User(int UId,string uName,string email,long phoneNo,string address);
record Orders(int OId,int UID,string order_status,string order_Date);

class DictionaryExample
{
    public void display()
    {
        // Console.WriteLine("enter any string");
        // int.TryParse(Console.ReadLine(),out int ab); 
        // Console.WriteLine($"Entered Input:{ab}");

        Dictionary<int,string> d1 = new();
        d1.Add(1,"Madhan");
        d1.Add(2,"akbar");
        d1.TryAdd(2,"rahman");
        d1.Add(3,"raja");
        d1.Add(4,"rani");
        d1.Add(5,"ravi");
        d1.TryGetValue(4,out string a);
        Console.WriteLine(a);
        Console.WriteLine(d1[1]);
        Console.WriteLine(d1.Count);

        for (int i = 1; i <= d1.Count;i++)
        {
            Console.WriteLine(d1[i]);
        }


    }
}