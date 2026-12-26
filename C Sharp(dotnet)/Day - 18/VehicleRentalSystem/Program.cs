using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static List<Vehicle> vehicles = new List<Vehicle>();
    static List<Customer> customers = new List<Customer>();
    static List<Rental> bookings = new List<Rental>();

    static RentalService rentalService;

    static int nextBookingId = 1001;

    static void Main()
    {
        SeedVehicles();

        rentalService = new RentalService(vehicles);

        Vehicle.DisplayCompanyDetails();

        DemonstrateRequiredConcepts();

        bool running = true;

        do
        {
            DisplayMenu();

            int choice = ReadInt("Enter your choice: ");

            switch (choice)
            {
                case 1:
                    AddVehicle();
                    break;

                case 2:
                    DisplayAllVehicles();
                    break;

                case 3:
                    DisplayAvailableVehicles();
                    break;

                case 4:
                    RegisterCustomer();
                    break;

                case 5:
                    SearchVehicle();
                    break;

                case 6:
                    BookVehicle();
                    break;

                case 7:
                    ReturnVehicle();
                    break;

                case 8:
                    CalculateBill();
                    break;

                case 9:
                    DisplayBookingHistory();
                    break;

                case 10:
                    Vehicle.DisplayStatistics();
                    break;

                case 11:
                    running = false;
                    Console.WriteLine(
                        "Thank you for using Vehicle Rental System.");
                    break;

                default:
                    Console.WriteLine("Invalid choice.");
                    break;
            }

        } while (running);
    }

    // Create at least two objects for each vehicle type
    static void SeedVehicles()
    {
        vehicles.Add(new Car(
            101, "Hyundai Creta", 1500m,
            "AP39AB1234", 5, "Petrol", true, "White"));

        vehicles.Add(new Car(
            102, "Maruti Swift", 1200m,
            "AP39CD5678", 5, "Petrol", false, "Red"));

        vehicles.Add(new Bike(
            201, "Royal Enfield", 500m,
            "AP39EF1111", 350, true, 35m, "Black"));

        vehicles.Add(new Bike(
            202, "Honda Activa", 300m,
            "AP39GH2222", 110, true, 45m, "Blue"));

        vehicles.Add(new Truck(
            301, "Tata Truck", 3000m,
            "AP39IJ3333", 10m, 10, 15m, "Yellow"));

        vehicles.Add(new Truck(
            302, "Ashok Leyland", 3500m,
            "AP39KL4444", 12m, 12, 18m, "White"));
    }

    static void DisplayMenu()
    {
        Console.WriteLine("\n========================================");
        Console.WriteLine("       VEHICLE RENTAL MANAGEMENT");
        Console.WriteLine("========================================");

        Console.WriteLine("1. Add Vehicle");
        Console.WriteLine("2. Display All Vehicles");
        Console.WriteLine("3. Display Available Vehicles");
        Console.WriteLine("4. Register Customer");
        Console.WriteLine("5. Search Vehicle");
        Console.WriteLine("6. Book Vehicle");
        Console.WriteLine("7. Return Vehicle");
        Console.WriteLine("8. Calculate Rental Bill");
        Console.WriteLine("9. Display Booking History");
        Console.WriteLine("10. Display Company Statistics");
        Console.WriteLine("11. Exit");
    }

    static void AddVehicle()
    {
        Console.WriteLine("1. Car  2. Bike  3. Truck");

        int type = ReadInt("Select vehicle type: ");

        int id = ReadInt("Enter vehicle ID: ");

        if (vehicles.Any(v => v.VehicleId == id))
        {
            Console.WriteLine("Vehicle ID already exists.");
            return;
        }

        string name = ReadText("Enter vehicle name: ");

        decimal price = ReadDecimal(
            "Enter rental price per day: ");

        if (price <= 0)
        {
            Console.WriteLine("Price must be greater than zero.");
            return;
        }

        string registration =
            ReadText("Enter registration number: ");

        string color = ReadText("Enter color: ");

        Vehicle vehicle = null;

        if (type == 1)
        {
            int seats = ReadInt("Enter number of seats: ");

            string fuel = ReadText("Enter fuel type: ");

            bool ac = ReadText("AC available? (yes/no): ")
                .Equals("yes", StringComparison.OrdinalIgnoreCase);

            vehicle = new Car(
                id, name, price, registration,
                seats, fuel, ac, color);
        }
        else if (type == 2)
        {
            int cc = ReadInt("Enter engine capacity: ");

            bool helmet = ReadText("Helmet available? (yes/no): ")
                .Equals("yes", StringComparison.OrdinalIgnoreCase);

            decimal mileage = ReadDecimal("Enter mileage: ");

            vehicle = new Bike(
                id, name, price, registration,
                cc, helmet, mileage, color);
        }
        else if (type == 3)
        {
            decimal capacity =
                ReadDecimal("Enter loading capacity: ");

            int wheels = ReadInt("Enter number of wheels: ");

            decimal maxLoad =
                ReadDecimal("Enter maximum load: ");

            vehicle = new Truck(
                id, name, price, registration,
                capacity, wheels, maxLoad, color);
        }
        else
        {
            Console.WriteLine("Invalid vehicle type.");
            return;
        }

        vehicles.Add(vehicle);

        rentalService = new RentalService(vehicles);

        Console.WriteLine("Vehicle added successfully.");
    }

    static void DisplayAllVehicles()
    {
        foreach (Vehicle vehicle in vehicles)
        {
            vehicle.DisplayVehicleDetails();
        }
    }

    static void DisplayAvailableVehicles()
    {
        foreach (Vehicle vehicle in vehicles)
        {
            if (vehicle.IsAvailable())
            {
                vehicle.DisplayVehicleDetails();
            }
        }
    }

    static void RegisterCustomer()
    {
        string name = ReadText("Enter customer name: ");

        string email = ReadText("Enter email: ");

        string phone = ReadText("Enter phone number: ");

        int age = ReadInt("Enter age: ");

        string city = ReadText("Enter city: ");

        Customer customer = new Customer(
            name, email, phone, age, city);

        customer.CustomerPin = ReadText(
            "Create a four-digit customer PIN: ");

        customers.Add(customer);

        // Named arguments in different order
        rentalService.RegisterCustomer(
            city: city,
            age: age,
            customerName: name,
            phoneNumber: phone,
            email: email);

        Console.WriteLine("Customer registered successfully.");
    }

    static void SearchVehicle()
    {
        Console.WriteLine(
            "1. Search by ID  2. Search by name  3. Search by maximum daily price");

        int option = ReadInt("Choose search type: ");

        Vehicle result = null;

        if (option == 1)
        {
            result = rentalService.SearchVehicle(
                ReadInt("Enter vehicle ID: "));
        }
        else if (option == 2)
        {
            result = rentalService.SearchVehicle(
                ReadText("Enter vehicle name: "));
        }
        else if (option == 3)
        {
            result = rentalService.SearchVehicle(
                ReadDecimal("Enter maximum price: "));
        }

        if (result == null)
        {
            Console.WriteLine("Vehicle not found.");
        }
        else
        {
            result.DisplayVehicleDetails();
        }
    }

    static void BookVehicle()
    {
        int id = ReadInt("Enter vehicle ID: ");

        Vehicle vehicle = rentalService.SearchVehicle(id);

        if (vehicle == null)
        {
            Console.WriteLine("Vehicle not found.");
            return;
        }

        string customerName =
            ReadText("Enter registered customer name: ");

        Customer customer = customers.FirstOrDefault(c =>
            c.CustomerName.Equals(
                customerName, StringComparison.OrdinalIgnoreCase));

        if (customer == null)
        {
            Console.WriteLine(
                "Customer not found. Register the customer first.");
            return;
        }

        int days = ReadInt("Enter rental days: ");

        decimal discount =
            ReadDecimal("Enter discount percentage (0 if none): ");

        decimal additional =
            ReadDecimal("Enter additional charges (0 if none): ");

        Rental rental = rentalService.CreateBooking(
            nextBookingId, vehicle, customer,
            days, discount, additional);

        if (rental != null)
        {
            nextBookingId++;

            bookings.Add(rental);

            rental.DisplayInvoice();

            Console.WriteLine("Vehicle booked successfully!");
        }
    }

    static void ReturnVehicle()
    {
        int id = ReadInt("Enter vehicle ID to return: ");

        Vehicle vehicle = rentalService.SearchVehicle(id);

        if (vehicle == null)
        {
            Console.WriteLine("Vehicle not found.");
            return;
        }

        if (vehicle.IsAvailable())
        {
            Console.WriteLine(
                "This vehicle is not currently rented.");
        }
        else
        {
            vehicle.ReturnVehicle();
        }
    }

    static void CalculateBill()
    {
        decimal price =
            ReadDecimal("Enter rental price per day: ");

        int days =
            ReadInt("Enter number of days: ");

        RentalService.CalculateRentalBill(
            price, days,
            out decimal baseAmount,
            out decimal gstAmount,
            out decimal finalAmount);

        Console.WriteLine($"Base amount : Rs. {baseAmount:F2}");
        Console.WriteLine($"GST amount  : Rs. {gstAmount:F2}");
        Console.WriteLine($"Final amount: Rs. {finalAmount:F2}");
    }

    static void DisplayBookingHistory()
    {
        if (bookings.Count == 0)
        {
            Console.WriteLine("No bookings available.");
            return;
        }

        foreach (Rental rental in bookings)
        {
            Console.WriteLine($"\nBooking ID: {rental.BookingId}");
            Console.WriteLine($"Customer: {rental.BookedCustomer.CustomerName}");
            Console.WriteLine($"Vehicle: {rental.BookedVehicle.VehicleName}");
            Console.WriteLine($"Amount: Rs. {rental.FinalAmount:F2}");
            Console.WriteLine($"Date: {rental.BookingDate}");
        }
    }

    static void DemonstrateRequiredConcepts()
    {
        Console.WriteLine(
            "\n========== C# CONCEPT DEMONSTRATIONS ==========");

        // in parameter
        decimal samplePrice = 1000m;

        RentalService.DisplayRentalPrice(in samplePrice);

        // params parameter
        Console.WriteLine(
            "Zero charges: " +
            RentalService.CalculateTotalAdditionalCharges());

        Console.WriteLine(
            "Two charges: " +
            RentalService.CalculateTotalAdditionalCharges(100m, 200m));

        Console.WriteLine(
            "Three charges: " +
            RentalService.CalculateTotalAdditionalCharges(
                100m, 500m, 200m));

        Console.WriteLine(
            "Five charges: " +
            RentalService.CalculateTotalAdditionalCharges(
                100m, 200m, 300m, 400m, 500m));

        // Static method overloading
        Console.WriteLine(
            RentalService.CalculateBill(1000m));

        Console.WriteLine(
            RentalService.CalculateBill(1000m, 3));

        Console.WriteLine(
            RentalService.CalculateBill(1000m, 3, 10m));

        // Optional parameters
        rentalService.BookVehicle(101, "Sample Customer");

        rentalService.BookVehicle(
            101, "Sample Customer",
            rentalDays: 5,
            insuranceRequired: true,
            discountPercentage: 10m);

        // out parameter
        RentalService.CalculateRentalBill(
            1000m, 5,
            out decimal baseAmount,
            out decimal gst,
            out decimal finalAmount);

        Console.WriteLine(
            $"out example: Base={baseAmount}, GST={gst}, Final={finalAmount}");

        // Non-static method overloading
        rentalService.DisplayBooking(1001, "Ravi");

        rentalService.DisplayBooking("Ravi", 1001);

        // Implicit casting
        byte smallNumber = 10;
        int intValue = smallNumber;

        long longValue = intValue;

        double doubleValue = intValue;

        char letter = 'A';
        int charCode = letter;

        Console.WriteLine($"byte to int: {smallNumber} -> {intValue}");
        Console.WriteLine($"int to long: {intValue} -> {longValue}");
        Console.WriteLine($"int to double: {intValue} -> {doubleValue}");
        Console.WriteLine($"char to int: {letter} -> {charCode}");

        // Explicit casting
        double decimalNumber = 12.75;

        int fromDouble = (int)decimalNumber;

        decimal money = 99.90m;

        int fromDecimal = (int)money;

        long largeNumber = 50000L;

        int fromLong = (int)largeNumber;

        int code = 66;

        char fromInt = (char)code;

        Console.WriteLine($"double to int: {decimalNumber} -> {fromDouble}");
        Console.WriteLine($"decimal to int: {money} -> {fromDecimal}");
        Console.WriteLine($"long to int: {largeNumber} -> {fromLong}");
        Console.WriteLine($"int to char: {code} -> {fromInt}");

        // Upcasting and runtime polymorphism
        Vehicle[] vehicleReferences = vehicles.ToArray();

        foreach (Vehicle item in vehicleReferences)
        {
            Console.WriteLine(
                $"{item.VehicleName}: 2-day rental = Rs. {item.CalculateRental(2):F2}");
        }

        // Downcasting with pattern matching
        Vehicle selected =
            vehicles.FirstOrDefault(v => v.VehicleId == 101);

        if (selected is Car selectedCar)
        {
            Console.WriteLine(
                $"Downcast Car: seats = {selectedCar.NumberOfSeats}");
        }

        Vehicle selectedBike =
            vehicles.FirstOrDefault(v => v.VehicleId == 201);

        if (selectedBike is Bike bike)
        {
            Console.WriteLine(
                $"Downcast Bike: engine = {bike.EngineCapacity} CC");
        }

        Vehicle selectedTruck =
            vehicles.FirstOrDefault(v => v.VehicleId == 301);

        if (selectedTruck is Truck truck)
        {
            Console.WriteLine(
                $"Downcast Truck: wheels = {truck.NumberOfWheels}");
        }

        // Parameterless and two-parameter constructors
        Vehicle defaultVehicle = new Vehicle();

        Vehicle twoParameterVehicle =
            new Vehicle(901, "Two Parameter Demo");

        // Copy constructor
        Vehicle copiedVehicle = new Vehicle(vehicles[0]);

        Console.WriteLine(
            $"Copied vehicle has new ID: {copiedVehicle.VehicleId}");

        // Read-write property validation
        copiedVehicle.RentalPricePerDay = 750m;

        copiedVehicle.RentalPricePerDay = -10m;

        // Init-only property
        Vehicle initDemo = new Vehicle(900, "Init Demo", 800m)
        {
            RegistrationNumber = "INIT-900",
            VehicleColor = "Green"
        };

        Console.WriteLine(
            $"Init-only registration: {initDemo.RegistrationNumber}");

        // Computed properties
        initDemo.RentalDays = 2;

        Console.WriteLine(
            $"Computed rent: {initDemo.TotalRentalAmount}, GST: {initDemo.GSTAmount}");

        // Private constructor
        RentalConfiguration configuration =
            RentalConfiguration.CreateConfiguration();

        Console.WriteLine(
            $"Configuration: GST {configuration.DefaultGstRate}%, " +
            $"max days {configuration.MaximumRentalDays}");
    }

    static string ReadText(string message)
    {
        Console.Write(message);

        return Console.ReadLine() ?? "";
    }

    static int ReadInt(string message)
    {
        int value;

        while (true)
        {
            Console.Write(message);

            if (int.TryParse(Console.ReadLine(), out value))
            {
                return value;
            }

            Console.WriteLine(
                "Please enter a valid whole number.");
        }
    }

    static decimal ReadDecimal(string message)
    {
        decimal value;

        while (true)
        {
            Console.Write(message);

            if (decimal.TryParse(Console.ReadLine(), out value))
            {
                return value;
            }

            Console.WriteLine(
                "Please enter a valid amount.");
        }
    }
}