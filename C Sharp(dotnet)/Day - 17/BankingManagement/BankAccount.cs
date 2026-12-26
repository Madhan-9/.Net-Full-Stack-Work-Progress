
using System;
using System.Collections.Generic;

public class BankAccount
{
    // 1. Instance Variables
    public long accountNumber;
    public string accountHolderName = "";
    public decimal balance;
    public string accountType = "";
    public int age;
    public char gender;
    public bool isActive;

    // 2. Static Variables
    public static string bankName = "MADHAN Bank";
    public static int totalAccounts = 0;
    public static int totalTransactions = 0;

    // 3. Constants
    public const decimal MINIMUM_BALANCE = 500;
    public const decimal MAXIMUM_WITHDRAWAL = 25000;

    // 4. Readonly Field
    public readonly DateTime accountCreatedDate;

    // 5. Account PIN
    public string accountPin = "1234";

    // 6. Transaction History
    public List<Transaction> transactions =
        new List<Transaction>();

    // 7. Constructor
    public BankAccount()
    {
        accountCreatedDate = DateTime.Now;
    }

    // 8. Static Method
    public static void DisplayBankName()
    {
        Console.WriteLine("Bank Name: " + bankName);
    }

    // 9. Safe Integer Input
    private static int ReadInt(string message)
    {
        int value;

        while (true)
        {
            Console.Write(message);

            if (int.TryParse(Console.ReadLine(), out value))
                return value;

            Console.WriteLine("Enter a valid integer.");
        }
    }

    // 10. Safe Long Input
    private static long ReadLong(string message)
    {
        long value;

        while (true)
        {
            Console.Write(message);

            if (long.TryParse(Console.ReadLine(), out value))
                return value;

            Console.WriteLine("Enter a valid number.");
        }
    }

    // 11. Safe Decimal Input
    private static decimal ReadDecimal(string message)
    {
        decimal value;

        while (true)
        {
            Console.Write(message);

            if (decimal.TryParse(Console.ReadLine(), out value))
                return value;

            Console.WriteLine("Enter a valid amount.");
        }
    }

    // 12. Create Account
    public void CreateAccount()
    {
        accountNumber = ReadLong("Enter account number: ");

        while (!ValidateAccountNumber(accountNumber))
        {
            Console.WriteLine("Invalid account number.");
            accountNumber = ReadLong("Enter account number: ");
        }

        Console.Write("Enter account holder name: ");
        accountHolderName = Console.ReadLine() ?? "";

        age = ReadInt("Enter age: ");

        // Using Console.Read()
        Console.Write("Enter gender (M/F): ");

        int genderValue = Console.Read();
        gender = (char)genderValue;

        // Consume remaining Enter key
        Console.ReadLine();

        Console.WriteLine("Gender: " + gender);
        Console.WriteLine("Gender integer value: " + genderValue);

        Console.WriteLine("\nSelect Account Type");
        Console.WriteLine("1. Savings");
        Console.WriteLine("2. Current");
        Console.WriteLine("3. Salary");

        int choice = ReadInt("Enter choice: ");

        switch (choice)
        {
            case 1:
                accountType = "Savings";
                break;

            case 2:
                accountType = "Current";
                break;

            case 3:
                accountType = "Salary";
                break;

            default:
                accountType = "Other";
                Console.WriteLine("Invalid choice. Other selected.");
                break;
        }

        decimal initialDeposit =
            ReadDecimal("Enter initial deposit: ");

        if (initialDeposit >= MINIMUM_BALANCE)
        {
            balance = initialDeposit;
            isActive = true;

            AddTransaction("Initial Deposit", initialDeposit);

            totalAccounts++;

            Console.WriteLine("Account created successfully!");
        }
        else
        {
            Console.WriteLine(
                "Minimum initial deposit is Rs. 500.");

            balance = 0;
            isActive = false;

            Console.WriteLine("Account creation failed.");
        }
    }

    // 13. Add Transaction
    public void AddTransaction(string type, decimal amount)
    {
        Transaction t = new Transaction(
            transactions.Count + 1,
            type,
            amount,
            balance
        );

        transactions.Add(t);
        totalTransactions++;
    }

    // 14. Deposit
    public void Deposit(decimal amount)
    {
        if (isActive)
        {
            if (amount > 0)
            {
                decimal previousBalance = balance;

                // Using ref parameter
                UpdateBalance(ref balance, amount);

                AddTransaction("Deposit", amount);

                Console.WriteLine("Deposit successful!");
                Console.WriteLine(
                    "Previous Balance: " + previousBalance);

                Console.WriteLine(
                    "Updated Balance: " + balance);
            }
            else
            {
                Console.WriteLine("Invalid deposit amount.");
            }
        }
        else
        {
            Console.WriteLine("Account is inactive.");
        }
    }

    // 15. Withdraw
    public void Withdraw(decimal amount)
    {
        if (isActive)
        {
            if (amount > 0)
            {
                if (amount <= MAXIMUM_WITHDRAWAL)
                {
                    if (balance - amount >= MINIMUM_BALANCE)
                    {
                        balance -= amount;

                        AddTransaction("Withdrawal", amount);

                        Console.WriteLine("Withdrawal successful!");
                        Console.WriteLine(
                            "Remaining Balance: " + balance);
                    }
                    else
                    {
                        Console.WriteLine(
                            "Insufficient balance or minimum balance violation.");
                    }
                }
                else
                {
                    Console.WriteLine(
                        "Maximum withdrawal limit is Rs. 25000.");
                }
            }
            else
            {
                Console.WriteLine(
                    "Enter a valid withdrawal amount.");
            }
        }
        else
        {
            Console.WriteLine("Account is inactive.");
        }
    }

    // 16. Check Balance
    public decimal CheckBalance()
    {
        return balance;
    }

    // 17. Display Account Details
    public void DisplayAccountDetails()
    {
        Console.WriteLine("\n========== ACCOUNT DETAILS ==========");

        Console.WriteLine("Bank Name: " + bankName);
        Console.WriteLine("Account Number: " + accountNumber);
        Console.WriteLine("Holder Name: " + accountHolderName);
        Console.WriteLine("Age: " + age);
        Console.WriteLine("Gender: " + gender);
        Console.WriteLine("Account Type: " + accountType);
        Console.WriteLine("Balance: Rs. " + balance);

        Console.WriteLine(
            "Status: " + (isActive ? "Active" : "Inactive"));

        Console.WriteLine("Created Date: " + accountCreatedDate);

        Console.WriteLine(
            "Customer Category: " + GetCustomerCategory());
    }

    // 18. Display Transaction History
    public void DisplayTransactions()
    {
        Console.WriteLine("\n========== TRANSACTION HISTORY ==========");

        if (transactions.Count == 0)
        {
            Console.WriteLine("No transactions found.");
            return;
        }

        foreach (Transaction t in transactions)
        {
            t.DisplayTransaction();
        }
    }

    // 19. Switch Expression
    public decimal GetInterestRate()
    {
        return accountType switch
        {
            "Savings" => 4.0m,
            "Current" => 0.0m,
            "Salary" => 3.5m,
            _ => 0.0m
        };
    }

    // 20. Calculate Interest
    public void CalculateInterest()
    {
        decimal rate = GetInterestRate();

        decimal interest =
            CalculateAnnualInterest(balance, rate);

        Console.WriteLine("Interest Rate: " + rate + "%");
        Console.WriteLine("Annual Interest: Rs. " + interest);
    }

    // 21. Pass by Value
    public decimal CalculateAnnualInterest(
        decimal amount, decimal rate)
    {
        decimal interest = amount * rate / 100;

        return interest;
    }

    // 22. Customer Category
    public string GetCustomerCategory()
    {
        if (balance >= 100000)
            return "Platinum";

        else if (balance >= 50000)
            return "Gold";

        else if (balance >= 10000)
            return "Silver";

        else
            return "Regular";
    }

    // 23. Five Year Balance Projection
    public void DisplayProjection()
    {
        decimal projectedBalance = balance;
        decimal rate = GetInterestRate();

        Console.WriteLine("\n5 Year Balance Projection");

        for (int year = 1; year <= 5; year++)
        {
            projectedBalance +=
                projectedBalance * rate / 100;

            Console.WriteLine(
                "Year " + year + ": Rs. " + projectedBalance);
        }
    }

    // 24. PIN Verification using while
    public bool VerifyPin()
    {
        int attempts = 0;

        while (attempts < 3)
        {
            Console.Write("Enter account PIN: ");

            string enteredPin = Console.ReadLine() ?? "";

            if (enteredPin == accountPin)
            {
                Console.WriteLine("Login successful!");
                return true;
            }
            else
            {
                attempts++;

                Console.WriteLine("Incorrect PIN.");
            }
        }

        Console.WriteLine("Account Temporarily Locked");

        return false;
    }
    // 25. Static Bank Statistics
    public static void DisplayBankStatistics()
    {
        Console.WriteLine("\n========== BANK STATISTICS ==========");

        Console.WriteLine("Total Accounts: " + totalAccounts);

        Console.WriteLine(
            "Total Transactions: " + totalTransactions);
    }
    // 26. Validate Account Number
    public static bool ValidateAccountNumber(long number)
    {
        return number > 0;
    }
    // 27. Display Banking Menu
    public static void DisplayMenu()
    {
        Console.WriteLine(
            "\n========== BANKING MANAGEMENT SYSTEM ==========");
        Console.WriteLine("1. Create Bank Account");
        Console.WriteLine("2. Deposit Amount");
        Console.WriteLine("3. Withdraw Amount");
        Console.WriteLine("4. Check Balance");
        Console.WriteLine("5. Display Account Details");
        Console.WriteLine("6. Display Transaction History");
        Console.WriteLine("7. Calculate Interest");
        Console.WriteLine("8. Transfer Amount");
        Console.WriteLine("9. Display Bank Statistics");
        Console.WriteLine("10. Exit");

        Console.Write("Enter your choice: ");
    }
    // 28. Transfer Amount
    public void TransferAmount(
        BankAccount receiver, decimal amount)
    {
        if (!isActive || !receiver.isActive)
        {
            Console.WriteLine(
                "One of the accounts is inactive.");

            return;
        }
        if (receiver == this)
        {
            Console.WriteLine(
                "Cannot transfer to the same account.");

            return;
        }
        if (amount <= 0)
        {
            Console.WriteLine("Invalid transfer amount.");
            return;
        }
        if (amount > MAXIMUM_WITHDRAWAL)
        {
            Console.WriteLine(
                "Maximum transfer limit is Rs. 25000.");

            return;
        }
        if (balance - amount < MINIMUM_BALANCE)
        {
            Console.WriteLine("Insufficient balance.");
            return;
        }
        decimal previousBalance = balance;
        balance -= amount;
        receiver.balance += amount;
        AddTransaction("Transfer Sent", amount);
        receiver.AddTransaction("Transfer Received", amount);
        Console.WriteLine("Transfer successful!");
        Console.WriteLine(
            "Sender Previous Balance: " + previousBalance);
        Console.WriteLine(
            "Sender Remaining Balance: " + balance);
        Console.WriteLine(
            "Receiver Updated Balance: " + receiver.balance);
    }
    // 29. ref Parameter
    public static void UpdateBalance(
        ref decimal balance, decimal amount)
    {
        balance = balance + amount;
    }
    // 30. out Parameter
    public static void CalculateLoanDetails(
        decimal principal,
        decimal rate,
        int years,
        out decimal interest,
        out decimal repayment,
        out decimal installment)
    {
        interest = 0;
        repayment = 0;
        installment = 0;
        if (principal <= 0 || rate < 0 || years <= 0)
        {
            Console.WriteLine("Invalid loan details.");
            return;
        }
        interest = (principal * rate * years) / 100;
        repayment = principal + interest;
        installment = repayment / (years * 12);
    }
}
