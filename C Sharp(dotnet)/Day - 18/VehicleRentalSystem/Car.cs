public class Car : Vehicle
{
    public int NumberOfSeats { get; set; }
    public string FuelType { get; set; }
    public bool IsACAvailable { get; set; }

    public Car(int id, string name, decimal price,
               string registration, int seats,
               string fuelType, bool acAvailable, string color)
        : base(id, name, price)
    {
        RegistrationNumber = registration;
        NumberOfSeats = seats;
        FuelType = fuelType;
        IsACAvailable = acAvailable;
        VehicleColor = color;
    }

    public override decimal CalculateRental(int days)
    {
        return base.CalculateRental(days) + 500m;
    }

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();

        Console.WriteLine("Vehicle Type        : Car");
        Console.WriteLine($"Number of Seats     : {NumberOfSeats}");
        Console.WriteLine($"Fuel Type           : {FuelType}");
        Console.WriteLine($"AC Available        : {(IsACAvailable ? "Yes" : "No")}");
    }
}