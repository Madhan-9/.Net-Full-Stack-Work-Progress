
using System;

public class Transaction
{
    public int transactionId;
    public string transactionType;
    public decimal amount;
    public DateTime transactionDate;
    public decimal remainingBalance;

    public Transaction(
        int id,
        string type,
        decimal amount,
        decimal balance)
    {
        transactionId = id;
        transactionType = type;
        this.amount = amount;
        remainingBalance = balance;
        transactionDate = DateTime.Now;
    }

    public void DisplayTransaction()
    {
        Console.WriteLine("----------------------------");
        Console.WriteLine("Transaction ID: " + transactionId);
        Console.WriteLine("Type: " + transactionType);
        Console.WriteLine("Amount: Rs. " + amount);
        Console.WriteLine("Date: " + transactionDate);
        Console.WriteLine("Remaining Balance: Rs. " + remainingBalance);
    }
}
