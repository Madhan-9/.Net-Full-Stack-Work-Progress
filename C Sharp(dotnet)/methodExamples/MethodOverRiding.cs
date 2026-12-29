using System.ComponentModel.DataAnnotations;
class Parent
{
    virtual public void Display()
    {
        Console.WriteLine("this is display method present in super class");
        
    }
}

class Child:Parent
{
     override public void Display()
    {
        Console.WriteLine("Overridden diplay method");
    }
}