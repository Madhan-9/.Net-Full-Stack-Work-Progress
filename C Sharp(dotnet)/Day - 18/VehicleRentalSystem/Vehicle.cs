using System;

public class Vehicle
{
    // Instance fields
    protected int vehicleId;
    protected string vehicleName;
    protected string registrationNumber;
    protected decimal rentalPricePerDay;
    protected bool isAvailable;

    // Static fields
    public static string companyName;
    public static int totalVehicles;
    public static int totalBookings;
    public static decimal totalRevenue;

    // Constant fields
    public const decimal GST_RATE = 18m;
    public const int MAX_RENTAL_DAYS = 30;

    // Readonly field
    public readonly DateTime registrationDate;

    private string customerPin;

    public int RentalDays { get; set; }

    // Read-write property
    public decimal RentalPricePerDay
    {
        get { return rentalPricePerDay; }
        set
        {
            if (value > 0)
                rentalPricePerDay = value;
            else
                Console.WriteLine("Rental price must be greater than zero.");
        }
    }

    // Read-only property
    public int VehicleId
    {
        get { return vehicleId; }
    }

    // Auto-implemented properties
    public string VehicleName { get; set; }
    public string VehicleColor { get; set; }

    // Init-only property
    public string RegistrationNumber
    {
        get { return registrationNumber; }
        init { registrationNumber = value; }
    }

    // Computed properties
    public decimal TotalRentalAmount => RentalPricePerDay * RentalDays;

    public decimal GSTAmount =>
        TotalRentalAmount * GST_RATE / 100m;

    // Write-only property
    public string CustomerPin
    {
        set
        {
            if (value != null && value.Length == 4 &&
                IsAllDigits(value))
                customerPin = value;
            else
                Console.WriteLine("PIN must contain exactly four digits.");
        }
    }

    // Static constructor
    static Vehicle()
    {
        companyName = "Madhan Vehicle Rentals";
        totalVehicles = 0;
        totalBookings = 0;
        totalRevenue = 0m;

        Console.WriteLine("Vehicle static constructor executed.");
    }

    // Parameterless constructor
    public Vehicle() : this(GenerateVehicleId(), "Unknown Vehicle", 500m)
    {
        Console.WriteLine("Vehicle parameterless constructor executed.");
    }

    // Constructor with two parameters
    public Vehicle(int vehicleId, string vehicleName)
        : this(vehicleId, vehicleName, 500m)
    {
        Console.WriteLine("Vehicle two-parameter constructor executed.");
    }

    // Parameterized constructor
    public Vehicle(int vehicleId, string vehicleName,
                   decimal rentalPricePerDay)
    {
        this.vehicleId = vehicleId;
        this.vehicleName = vehicleName;

        VehicleName = vehicleName;
        VehicleColor = "Not specified";

        this.rentalPricePerDay =
            rentalPricePerDay > 0 ? rentalPricePerDay : 500m;

        isAvailable = true;
        registrationDate = DateTime.Now;

        totalVehicles++;

        Console.WriteLine("Vehicle parameterized constructor executed.");
    }

    // Copy constructor
    public Vehicle(Vehicle other)
        : this(GenerateVehicleId(),
               other.VehicleName,
               other.RentalPricePerDay)
    {
        VehicleColor = other.VehicleColor;
        RegistrationNumber = "COPY-" + VehicleId;

        Console.WriteLine("Vehicle copy constructor executed.");
    }

    private static int GenerateVehicleId()
    {
        return 1000 + totalVehicles + 1;
    }

    private static bool IsAllDigits(string value)
    {
        foreach (char ch in value)
        {
            if (!char.IsDigit(ch))
                return false;
        }

        return true;
    }

    // Virtual method
    public virtual decimal CalculateRental(int days)
    {
        return RentalPricePerDay * days;
    }

    // Virtual display method
    public virtual void DisplayVehicleDetails()
    {
        Console.WriteLine("----------------------------------------");
        Console.WriteLine($"Vehicle ID          : {VehicleId}");
        Console.WriteLine($"Vehicle Name        : {VehicleName}");
        Console.WriteLine($"Registration Number : {RegistrationNumber}");
        Console.WriteLine($"Color               : {VehicleColor}");
        Console.WriteLine($"Rental Price/Day    : Rs. {RentalPricePerDay:F2}");
        Console.WriteLine($"Registration Date   : {registrationDate}");
        Console.WriteLine($"Availability        : {(isAvailable ? "Available" : "Rented")}");
    }

    public void RentVehicle()
    {
        if (isAvailable)
        {
            isAvailable = false;
            Console.WriteLine("Vehicle marked as rented.");
        }
        else
        {
            Console.WriteLine("Vehicle is already rented.");
        }
    }

    public void ReturnVehicle()
    {
        isAvailable = true;
        Console.WriteLine("Vehicle returned successfully.");
    }

    public decimal CalculateRentalAmount(int days)
    {
        return CalculateRental(days);
    }

    public void UpdateRentalPrice(decimal price)
    {
        RentalPricePerDay = price;
    }

    public bool IsAvailable()
    {
        return isAvailable;
    }

    // Static methods
    public static void DisplayCompanyDetails()
    {
        Console.WriteLine($"Company: {companyName}");
        Console.WriteLine($"GST Rate: {GST_RATE}%");
        Console.WriteLine($"Maximum rental days: {MAX_RENTAL_DAYS}");
    }

    public static void DisplayStatistics()
    {
        Console.WriteLine("\n========== COMPANY STATISTICS ==========");
        Console.WriteLine($"Total vehicles : {totalVehicles}");
        Console.WriteLine($"Total bookings : {totalBookings}");
        Console.WriteLine($"Total revenue  : Rs. {totalRevenue:F2}");
    }

    public static decimal CalculateGST(decimal amount)
    {
        return amount * GST_RATE / 100m;
    }

    public static bool ValidateRentalDays(int days)
    {
        return days >= 1 && days <= MAX_RENTAL_DAYS;
    }
}