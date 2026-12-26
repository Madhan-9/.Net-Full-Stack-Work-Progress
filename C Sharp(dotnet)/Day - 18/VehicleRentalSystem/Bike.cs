public class Bike : Vehicle
{
    public int EngineCapacity { get; set; }
    public bool HelmetAvailable { get; set; }
    public decimal Mileage { get; set; }

    public Bike(int id, string name, decimal price,
                string registration, int engineCapacity,
                bool helmetAvailable, decimal mileage, string color)
        : base(id, name, price)
    {
        RegistrationNumber = registration;
        EngineCapacity = engineCapacity;
        HelmetAvailable = helmetAvailable;
        Mileage = mileage;
        VehicleColor = color;
    }

    public override decimal CalculateRental(int days)
    {
        return base.CalculateRental(days) + 100m;
    }

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();

        Console.WriteLine("Vehicle Type        : Bike");
        Console.WriteLine($"Engine Capacity     : {EngineCapacity} CC");
        Console.WriteLine($"Helmet Available    : {(HelmetAvailable ? "Yes" : "No")}");
        Console.WriteLine($"Mileage             : {Mileage} km/l");
    }
}