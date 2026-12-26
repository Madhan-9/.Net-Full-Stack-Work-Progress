using System;
using System.Linq;

public class Customer
{
    public string CustomerName { get; set; }
    public string CustomerEmail { get; set; }
    public string PhoneNumber { get; set; }
    public int Age { get; set; }
    public string City { get; set; }

    private string pin;

    // Write-only property
    public string CustomerPin
    {
        set
        {
            if (value != null && value.Length == 4 &&
                value.All(char.IsDigit))
                pin = value;
            else
                Console.WriteLine("Customer PIN must contain exactly four digits.");
        }
    }

    public Customer(string customerName, string email,
                    string phoneNumber, int age, string city)
    {
        CustomerName = customerName;
        CustomerEmail = email;
        PhoneNumber = phoneNumber;
        Age = age;
        City = city;
    }

    public void DisplayCustomer()
    {
        Console.WriteLine($"Customer Name : {CustomerName}");
        Console.WriteLine($"Email         : {CustomerEmail}");
        Console.WriteLine($"Phone         : {PhoneNumber}");
        Console.WriteLine($"Age           : {Age}");
        Console.WriteLine($"City          : {City}");
    }
}