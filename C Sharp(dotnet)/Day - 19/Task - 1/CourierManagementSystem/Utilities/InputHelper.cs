namespace CourierManagement.Utilities
{
    public static class InputHelper
    {
        public static string ReadString(string message)
        {
            while (true)
            {
                Console.Write(message);
                string? value = Console.ReadLine();

                if (!string.IsNullOrWhiteSpace(value))
                    return value.Trim();

                Console.WriteLine("Input cannot be empty. Try again.");
            }
        }

        public static double ReadDouble(string message)
        {
            while (true)
            {
                Console.Write(message);
                string? input = Console.ReadLine();

                try
                {
                    return double.Parse(input ?? "");
                }
                catch (FormatException)
                {
                    Console.WriteLine("Please enter a valid number.");
                }
                catch (OverflowException)
                {
                    Console.WriteLine("Number is too large.");
                }
            }
        }

        public static int ReadInt(string message)
        {
            while (true)
            {
                Console.Write(message);
                string? input = Console.ReadLine();

                try
                {
                    return int.Parse(input ?? "");
                }
                catch (FormatException)
                {
                    Console.WriteLine("Please enter a valid integer.");
                }
                catch (OverflowException)
                {
                    Console.WriteLine("Number is outside the allowed range.");
                }
            }
        }
    }
}