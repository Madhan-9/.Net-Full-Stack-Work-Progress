
using System;
using System.Collections.Generic;

class Program
{
    static List<BankAccount> accounts = new List<BankAccount>();

    static void Main(string[] args)
    {
        BankAccount.DisplayBankName();

        int choice;

        do
        {
            Console.Clear();

            BankAccount.DisplayBankName();
            BankAccount.DisplayMenu();

            choice = ReadInt("Enter choice: ");

            switch (choice)
            {
                case 1:
                    CreateNewAccount();
                    break;

                case 2:
                    DepositMoney();
                    break;

                case 3:
                    WithdrawMoney();
                    break;

                case 4:
                    CheckBalance();
                    break;

                case 5:
                    DisplayDetails();
                    break;

                case 6:
                    DisplayHistory();
                    break;

                case 7:
                    CalculateInterest();
                    break;

                case 8:
                    TransferMoney();
                    break;

                case 9:
                    BankAccount.DisplayBankStatistics();
                    break;

                case 10:
                    Console.WriteLine("Thank you for using MADHAN Bank!");
                    break;

                default:
                    Console.WriteLine("Invalid menu option.");
                    break;
            }

            if (choice != 10)
            {
                Console.WriteLine("\nPress any key to continue...");
                Console.ReadKey();
            }

        } while (choice != 10);

        Console.WriteLine("Application closed.");
    }

    static void CreateNewAccount()
    {
        BankAccount account = new BankAccount();

        account.CreateAccount();

        if (account.accountNumber > 0 &&
            BankAccount.ValidateAccountNumber(account.accountNumber))
        {
            bool duplicate = accounts.Exists(
                a => a.accountNumber == account.accountNumber);

            if (!duplicate)
            {
                accounts.Add(account);
            }
            else
            {
                Console.WriteLine("Account number already exists.");
            }
        }
    }

    static BankAccount FindAccount()
    {
        long number = ReadLong("Enter account number: ");

        BankAccount account = accounts.Find(
            a => a.accountNumber == number);

        if (account == null)
        {
            Console.WriteLine("Account not found.");
            return null;
        }

        if (!account.VerifyPin())
        {
            return null;
        }

        return account;
    }

    static void DepositMoney()
    {
        BankAccount account = FindAccount();

        if (account == null) return;

        int count = ReadInt("How many deposit amounts do you want to enter? ");

        for (int i = 1; i <= count; i++)
        {
            decimal amount = ReadDecimal("Enter deposit amount: ");

            if (amount <= 0)
            {
                Console.WriteLine("Invalid amount. Skipping this deposit.");
                continue;
            }

            account.Deposit(amount);
        }
    }

    static void WithdrawMoney()
    {
        BankAccount account = FindAccount();

        if (account == null) return;

        decimal amount = ReadDecimal("Enter withdrawal amount: ");

        account.Withdraw(amount);
    }

    static void CheckBalance()
    {
        BankAccount account = FindAccount();

        if (account == null) return;

        Console.WriteLine("Current Balance: Rs. " +
                          account.CheckBalance());
    }

    static void DisplayDetails()
    {
        BankAccount account = FindAccount();

        if (account == null) return;

        account.DisplayAccountDetails();
    }

    static void DisplayHistory()
    {
        BankAccount account = FindAccount();

        if (account == null) return;

        account.DisplayTransactions();
    }

    static void CalculateInterest()
    {
        BankAccount account = FindAccount();

        if (account == null) return;

        account.CalculateInterest();
        account.DisplayProjection();

        // Loan calculation using out parameters
        decimal principal = ReadDecimal("Enter loan amount: ");
        decimal rate = ReadDecimal("Enter annual loan interest rate: ");
        int years = ReadInt("Enter loan duration in years: ");

        decimal interest;
        decimal repayment;
        decimal installment;

        BankAccount.CalculateLoanDetails(
            principal, rate, years,
            out interest, out repayment, out installment);

        Console.WriteLine("Loan Interest: Rs. " + interest);
        Console.WriteLine("Total Repayment: Rs. " + repayment);
        Console.WriteLine("Monthly Installment: Rs. " + installment);
    }

    static void TransferMoney()
    {
        Console.WriteLine("Sender Account");

        BankAccount sender = FindAccount();

        if (sender == null) return;

        Console.WriteLine("Receiver Account");

        long receiverNumber = ReadLong("Enter receiver account number: ");

        BankAccount receiver = accounts.Find(
            a => a.accountNumber == receiverNumber);

        if (receiver == null)
        {
            Console.WriteLine("Receiver account not found.");
            return;
        }

        decimal amount = ReadDecimal("Enter transfer amount: ");

        sender.TransferAmount(receiver, amount);
    }

    // Safe input methods using TryParse()
    static int ReadInt(string message)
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

    static long ReadLong(string message)
    {
        long value;

        while (true)
        {
            Console.Write(message);

            if (long.TryParse(Console.ReadLine(), out value))
                return value;

            Console.WriteLine("Enter a valid account number.");
        }
    }

    static decimal ReadDecimal(string message)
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
}
