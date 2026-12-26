using System;
using System.Collections.Generic;
using System.Linq;

public class RentalService
{
    private readonly List<Vehicle> vehicles;

    public RentalService(List<Vehicle> vehicles)
    {
        this.vehicles = vehicles;
    }

    // Static method overloading
    public static decimal CalculateBill(decimal price)
    {
        return price;
    }

    public static decimal CalculateBill(decimal price, int days)
    {
        return price * days;
    }

    public static decimal CalculateBill(decimal price,
                                        int days, decimal discount)
    {
        decimal amount = price * days;

        return amount - (amount * discount / 100m);
    }

    // Non-static method overloading
    public Vehicle SearchVehicle(int vehicleId)
    {
        return vehicles.FirstOrDefault(
            v => v.VehicleId == vehicleId);
    }

    public Vehicle SearchVehicle(string vehicleName)
    {
        return vehicles.FirstOrDefault(
            v => v.VehicleName.Equals(
                vehicleName, StringComparison.OrdinalIgnoreCase));
    }

    public Vehicle SearchVehicle(decimal maximumRentalPrice)
    {
        return vehicles.FirstOrDefault(
            v => v.RentalPricePerDay <= maximumRentalPrice);
    }

    // Overloading by parameter order
    public void DisplayBooking(int bookingId, string customerName)
    {
        Console.WriteLine(
            $"Booking ID: {bookingId}, Customer: {customerName}");
    }

    public void DisplayBooking(string customerName, int bookingId)
    {
        Console.WriteLine(
            $"Customer: {customerName}, Booking ID: {bookingId}");
    }

    // out parameter
    public static void CalculateRentalBill(
        decimal pricePerDay, int days,
        out decimal baseAmount,
        out decimal gstAmount,
        out decimal finalAmount)
    {
        baseAmount = pricePerDay * days;

        gstAmount = Vehicle.CalculateGST(baseAmount);

        finalAmount = baseAmount + gstAmount;
    }

    // in parameter
    public static void DisplayRentalPrice(in decimal price)
    {
        Console.WriteLine(
            $"Rental price per day: Rs. {price:F2}");

        // price = 100; // Not allowed
    }

    // params parameter
    public static decimal CalculateTotalAdditionalCharges(
        params decimal[] charges)
    {
        decimal total = 0m;

        foreach (decimal charge in charges)
        {
            total += charge;
        }

        return total;
    }

    // Optional parameters
    public void BookVehicle(
        int vehicleId,
        string customerName,
        int rentalDays = 1,
        bool insuranceRequired = false,
        decimal discountPercentage = 0)
    {
        Console.WriteLine("\nOptional-parameter booking demonstration:");

        Console.WriteLine($"Vehicle ID: {vehicleId}");
        Console.WriteLine($"Customer: {customerName}");
        Console.WriteLine($"Days: {rentalDays}");
        Console.WriteLine($"Insurance required: {insuranceRequired}");
        Console.WriteLine($"Discount: {discountPercentage}%");
    }

    // Named arguments
    public void RegisterCustomer(
        string customerName,
        string email,
        string phoneNumber,
        int age,
        string city)
    {
        Console.WriteLine("\nCustomer registration details:");

        Console.WriteLine($"Name: {customerName}");
        Console.WriteLine($"Email: {email}");
        Console.WriteLine($"Phone: {phoneNumber}");
        Console.WriteLine($"Age: {age}");
        Console.WriteLine($"City: {city}");
    }

    public Rental CreateBooking(
        int bookingId,
        Vehicle vehicle,
        Customer customer,
        int days,
        decimal discount,
        decimal additionalCharges)
    {
        if (vehicle == null || customer == null)
        {
            Console.WriteLine("Vehicle or customer was not found.");
            return null;
        }

        if (!vehicle.IsAvailable())
        {
            Console.WriteLine("This vehicle is not available.");
            return null;
        }

        if (!Vehicle.ValidateRentalDays(days))
        {
            Console.WriteLine("Invalid rental duration.");
            return null;
        }

        if (discount < 0 || discount > 100 || additionalCharges < 0)
        {
            Console.WriteLine("Invalid discount or additional charges.");
            return null;
        }

        vehicle.RentVehicle();

        Vehicle.totalBookings++;

        Rental rental = new Rental(
            bookingId, vehicle, customer,
            days, discount, additionalCharges);

        Vehicle.totalRevenue += rental.FinalAmount;

        return rental;
    }
}