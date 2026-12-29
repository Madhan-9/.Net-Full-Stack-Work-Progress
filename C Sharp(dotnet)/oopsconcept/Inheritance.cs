interface Demo
{
    void testMethod();
}

interface University
{
    public static string uName;
    public static string address;
}

class College : University, Demo
{
    public static string uName;
    public static string address;
    
    static College()
    {
        uName="srgec";
        address="Gudlavalleru";
        
    }
    public void testMethod()
    {
        Console.WriteLine("This is Test method");
    }
    
}