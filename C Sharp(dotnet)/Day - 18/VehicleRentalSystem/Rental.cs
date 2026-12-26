using System;

public class Rental
{
    public int BookingId { get; }
    public Vehicle BookedVehicle { get; }
    public Customer BookedCustomer { get; }
    public int RentalDays { get; }

    public decimal BaseAmount { get; }
    public decimal VehicleExtraCharge { get; }
    public decimal AdditionalCharges { get; }
    public decimal DiscountAmount { get; }
    public decimal GSTAmount { get; }
    public decimal FinalAmount { get; }

    public DateTime BookingDate { get; }

    public Rental(int bookingId, Vehicle vehicle,
                  Customer customer, int days,
                  decimal discountPercentage,
                  decimal additionalCharges)
    {
        BookingId = bookingId;
        BookedVehicle = vehicle;
        BookedCustomer = customer;
        RentalDays = days;
        BookingDate = DateTime.Now;

        BaseAmount = vehicle.RentalPricePerDay * days;

        VehicleExtraCharge =
            vehicle.CalculateRental(days) - BaseAmount;

        AdditionalCharges = additionalCharges;

        decimal subtotal =
            BaseAmount + VehicleExtraCharge + AdditionalCharges;

        DiscountAmount =
            subtotal * discountPercentage / 100m;

        decimal taxableAmount =
            subtotal - DiscountAmount;

        GSTAmount = Vehicle.CalculateGST(taxableAmount);

        FinalAmount = taxableAmount + GSTAmount;
    }

    public void DisplayInvoice()
    {
        Console.WriteLine("\n========================================");
        Console.WriteLine("               RENTAL INVOICE");
        Console.WriteLine("========================================");

        Console.WriteLine($"Booking ID          : {BookingId}");
        Console.WriteLine($"Customer Name       : {BookedCustomer.CustomerName}");
        Console.WriteLine($"Vehicle Name        : {BookedVehicle.VehicleName}");
        Console.WriteLine($"Rental Days         : {RentalDays}");

        Console.WriteLine($"Base Rental Amount  : Rs. {BaseAmount:F2}");
        Console.WriteLine($"Vehicle Extra Charge: Rs. {VehicleExtraCharge:F2}");
        Console.WriteLine($"Additional Charges  : Rs. {AdditionalCharges:F2}");
        Console.WriteLine($"Discount            : Rs. {DiscountAmount:F2}");
        Console.WriteLine($"GST (18%)           : Rs. {GSTAmount:F2}");

        Console.WriteLine("----------------------------------------");
        Console.WriteLine($"Final Rental Amount : Rs. {FinalAmount:F2}");
        Console.WriteLine("----------------------------------------");
    }
}