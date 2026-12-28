using System;
using System.IO;
using Microsoft.CSharp.RuntimeBinder;

using CourierManagement.Models;
using CourierManagement.Interfaces;
using CourierManagement.Services;
using CourierManagement.Exceptions;
using CourierManagement.Utilities;

class Program
{
    static ShipmentService service = new ShipmentService();
    static DeliveryService deliveryService = new DeliveryService();

    static int nextShipmentId = 1001;
    static int nextCustomerId = 1;

    static void Main()
    {
        int choice;

        do
        {
            Console.WriteLine("\n==================================");
            Console.WriteLine(" COURIER AND LOGISTICS SYSTEM");
            Console.WriteLine("==================================");
            Console.WriteLine("1. Register Customer");
            Console.WriteLine("2. Book Domestic Shipment");
            Console.WriteLine("3. Book International Shipment");
            Console.WriteLine("4. Book Express Shipment");
            Console.WriteLine("5. Display All Shipments");
            Console.WriteLine("6. Track Shipment");
            Console.WriteLine("7. Calculate Delivery Charges");
            Console.WriteLine("8. Calculate Package Dimensions");
            Console.WriteLine("9. Update Delivery Status");
            Console.WriteLine("10. Cancel Shipment");
            Console.WriteLine("11. Display Shipment Statistics");
            Console.WriteLine("12. Exit");
            Console.WriteLine("13. Demonstrate C# Concepts");

            choice = InputHelper.ReadInt("\nEnter your choice: ");

            try
            {
                switch (choice)
                {
                    case 1:
                        RegisterCustomer();
                        break;

                    case 2:
                        BookDomesticShipment();
                        break;

                    case 3:
                        BookInternationalShipment();
                        break;

                    case 4:
                        BookExpressShipment();
                        break;

                    case 5:
                        service.DisplayAllShipments();
                        break;

                    case 6:
                        TrackShipment();
                        break;

                    case 7:
                        CalculateCharges();
                        break;

                    case 8:
                        CalculateDimensions();
                        break;

                    case 9:
                        UpdateStatus();
                        break;

                    case 10:
                        CancelShipment();
                        break;

                    case 11:
                        service.DisplayStatistics();
                        break;

                    case 12:
                        Console.WriteLine("Thank you for using the system.");
                        break;

                    case 13:
                        DemonstrateConcepts();
                        break;

                    default:
                        Console.WriteLine("Invalid menu choice.");
                        break;
                }
            }
            catch (InvalidWeightException ex)
            {
                Console.WriteLine("\nInvalidWeightException: " + ex.Message);
            }
            catch (ShipmentNotFoundException ex)
            {
                Console.WriteLine("\nShipmentNotFoundException: " + ex.Message);
            }
            catch (InvalidDestinationException ex)
            {
                Console.WriteLine("\nInvalidDestinationException: " + ex.Message);
            }
            catch (DeliveryLimitExceededException ex)
            {
                Console.WriteLine("\nDeliveryLimitExceededException: " + ex.Message);
            }
            catch (ArgumentException ex)
            {
                Console.WriteLine("\nArgument Error: " + ex.Message);
            }
            catch (Exception ex)
            {
                Console.WriteLine("\nUnexpected Error: " + ex.Message);
            }
            finally
            {
                Console.WriteLine("\nOperation completed.");
            }

        } while (choice != 12);
    }

    static void RegisterCustomer()
    {
        string name = InputHelper.ReadString("Customer Name: ");
        string email = InputHelper.ReadString("Email: ");
        string phone = InputHelper.ReadString("Phone Number: ");
        string address = InputHelper.ReadString("Address: ");

        Customer customer = new Customer(
            nextCustomerId++,
            name,
            email,
            phone,
            address
        );

        service.RegisterCustomer(customer);
        Console.WriteLine(customer);
    }

    static void BookDomesticShipment()
    {
        string sender = InputHelper.ReadString("Sender Name: ");
        string receiver = InputHelper.ReadString("Receiver Name: ");
        string source = InputHelper.ReadString("Source: ");
        string destination = InputHelper.ReadString("Destination: ");

        double weight = InputHelper.ReadDouble("Package Weight (kg): ");
        double distance = InputHelper.ReadDouble("Distance (km): ");
        string state = InputHelper.ReadString("State: ");

        DomesticShipment shipment = new DomesticShipment(
            "SH" + nextShipmentId++,
            sender, receiver, source, destination,
            weight, distance, state
        );

        service.AddShipment(shipment);
        DisplayInvoice(shipment, 0);
    }

    static void BookInternationalShipment()
    {
        string sender = InputHelper.ReadString("Sender Name: ");
        string receiver = InputHelper.ReadString("Receiver Name: ");
        string source = InputHelper.ReadString("Source: ");
        string destination = InputHelper.ReadString("Destination: ");
        double weight = InputHelper.ReadDouble("Package Weight (kg): ");

        string country = InputHelper.ReadString("Destination Country: ");
        decimal customs = (decimal)InputHelper.ReadDouble("Customs Charge: ");
        decimal shipping = (decimal)InputHelper.ReadDouble("Shipping Charge: ");

        InternationalShipment shipment = new InternationalShipment(
            "SH" + nextShipmentId++,
            sender, receiver, source, destination,
            weight, country, customs, shipping
        );

        service.AddShipment(shipment);

        decimal insurance = shipment.CalculateInsurance();
        DisplayInvoice(shipment, insurance);
    }

    static void BookExpressShipment()
    {
        string sender = InputHelper.ReadString("Sender Name: ");
        string receiver = InputHelper.ReadString("Receiver Name: ");
        string source = InputHelper.ReadString("Source: ");
        string destination = InputHelper.ReadString("Destination: ");

        double weight = InputHelper.ReadDouble("Package Weight (kg): ");
        double distance = InputHelper.ReadDouble("Distance (km): ");
        string state = InputHelper.ReadString("State: ");
        string priority = InputHelper.ReadString("Priority Level: ");
        int hours = InputHelper.ReadInt("Expected Delivery Hours: ");

        ExpressShipment shipment = new ExpressShipment(
            "SH" + nextShipmentId++,
            sender, receiver, source, destination,
            weight, distance, state, priority, hours
        );

        service.AddShipment(shipment);
        DisplayInvoice(shipment, 100);
    }

    static void DisplayInvoice(Shipment shipment, decimal insurance)
    {
        decimal deliveryCharge = shipment.CalculateDeliveryCharge();

        var bill = service.CalculateShipmentBill(
            deliveryCharge,
            insurance,
            0
        );

        Console.WriteLine("\n========== SHIPMENT INVOICE ==========");
        shipment.DisplayShipmentDetails();
        Console.WriteLine($"Delivery Charge: ₹{deliveryCharge}");
        Console.WriteLine($"Insurance Charge: ₹{insurance}");
        Console.WriteLine($"Subtotal: ₹{bill.Subtotal}");
        Console.WriteLine($"GST (18%): ₹{bill.GSTAmount}");
        Console.WriteLine($"Final Amount: ₹{bill.FinalAmount}");
        Console.WriteLine("======================================");
    }

    static void TrackShipment()
    {
        string id = InputHelper.ReadString("Enter Shipment ID: ");
        Shipment shipment = service.FindShipment(id);

        if (shipment is ITrackable trackable)
        {
            deliveryService.Track(trackable);
        }
        else
        {
            Console.WriteLine("Tracking is not available for this shipment type.");
        }
    }

    static void CalculateCharges()
    {
        double weight = InputHelper.ReadDouble("Enter Weight: ");
        double distance = InputHelper.ReadDouble("Enter Distance: ");

        // Early binding: compiler selects method by arguments
        Console.WriteLine("\nCharge using one argument: " +
            service.CalculateCharge(weight));

        Console.WriteLine("Charge using two arguments: " +
            service.CalculateCharge(weight, distance));

        Console.WriteLine("Charge using three arguments: " +
            service.CalculateCharge(weight, distance, 100));
    }

    static void CalculateDimensions()
    {
        double length = InputHelper.ReadDouble("Length (cm): ");
        double width = InputHelper.ReadDouble("Width (cm): ");
        double height = InputHelper.ReadDouble("Height (cm): ");

        PackageDimensions original =
            new PackageDimensions(length, width, height);

        PackageDimensions copied = original;

        copied.Length = 100;

        Console.WriteLine("\nOriginal Dimensions:");
        original.DisplayDimensions();

        Console.WriteLine("\nCopied Dimensions:");
        copied.DisplayDimensions();

        // Interface reference
        IMeasurable measurable = original;
        Console.WriteLine("Volume through interface: " +
            measurable.CalculateVolume());
    }

    static void UpdateStatus()
    {
        string id = InputHelper.ReadString("Enter Shipment ID: ");
        Shipment shipment = service.FindShipment(id);

        Console.WriteLine("1. In Transit");
        Console.WriteLine("2. Out for Delivery");
        Console.WriteLine("3. Delivered");

        int statusChoice = InputHelper.ReadInt("Select Status: ");

        string status = statusChoice switch
        {
            1 => "In Transit",
            2 => "Out for Delivery",
            3 => "Delivered",
            _ => throw new ArgumentException("Invalid status choice.")
        };

        shipment.UpdateDeliveryStatus(status);
        Console.WriteLine("Shipment status updated.");
    }

    static void CancelShipment()
    {
        string id = InputHelper.ReadString("Enter Shipment ID: ");
        service.CancelShipment(id);
    }

    static void DemonstrateConcepts()
    {
        Console.WriteLine("\n========== C# CONCEPT DEMONSTRATIONS ==========");

        // 1. Late binding: base-class references
        Shipment domestic = new DomesticShipment(
            "D1", "Ravi", "Sai", "Vijayawada", "Hyderabad",
            10, 300, "Telangana");

        Shipment express = new ExpressShipment(
            "E1", "Ravi", "Sai", "Vijayawada", "Hyderabad",
            10, 300, "Telangana", "High", 12);

        Shipment international = new InternationalShipment(
            "I1", "Ravi", "Sai", "India", "USA",
            5, "USA", 300, 200);

        Console.WriteLine("\nLate Binding / Method Overriding:");
        Console.WriteLine("Domestic: ₹" + domestic.CalculateDeliveryCharge());
        Console.WriteLine("Express: ₹" + express.CalculateDeliveryCharge());
        Console.WriteLine("International: ₹" +
            international.CalculateDeliveryCharge());

        // 2. Interface references and loose coupling
        Console.WriteLine("\nInterface Demonstration:");

        ITrackable tracker = (ITrackable)express;
        deliveryService.Track(tracker);

        ITrackable internationalTracker = (ITrackable)international;
        deliveryService.Track(internationalTracker);

        IInsurable insurer = (IInsurable)international;
        deliveryService.ShowInsurance(insurer);

        IDeliverable deliverable = (IDeliverable)express;
        deliveryService.Deliver(deliverable);

        // 3. Records: value-based equality
        Console.WriteLine("\nRecord Demonstration:");

        Customer c1 = new Customer(
            1, "Ravi Kumar", "ravi@gmail.com",
            "9876543210", "Vijayawada");

        Customer c2 = new Customer(
            1, "Ravi Kumar", "ravi@gmail.com",
            "9876543210", "Vijayawada");

        Console.WriteLine("Record Equality: " + (c1 == c2));

        Customer updatedCustomer = c1 with
        {
            Address = "Hyderabad"
        };

        Console.WriteLine("Original Address: " + c1.Address);
        Console.WriteLine("Updated Address: " + updatedCustomer.Address);
        Console.WriteLine(c1.ToString());

        // 4. Tuple bill
        Console.WriteLine("\nTuple Demonstration:");

        var bill = service.CalculateShipmentBill(1000, 200, 300);

        Console.WriteLine($"Subtotal: ₹{bill.Subtotal}");
        Console.WriteLine($"GST: ₹{bill.GSTAmount}");
        Console.WriteLine($"Final Amount: ₹{bill.FinalAmount}");

        // 5. Dynamic type
        Console.WriteLine("\nDynamic Demonstration:");

        dynamic value = 101;
        DisplayTrackingInformation(value);

        value = "SH1001";
        DisplayTrackingInformation(value);

        value = new TrackingDetails(
            "SH1001", "Vijayawada", "In Transit", DateTime.Now);

        DisplayTrackingInformation(value);

        value = true;
        DisplayTrackingInformation(value);

        try
        {
            dynamic invalid = "Tracking ID";
            Console.WriteLine(invalid.NonExistingMember);
        }
        catch (RuntimeBinderException)
        {
            Console.WriteLine("Runtime binding error handled.");
        }

        // 6. Implicit and explicit casting
        Console.WriteLine("\nType Casting:");

        byte smallNumber = 10;
        int integerNumber = smallNumber;       // implicit
        double doubleNumber = integerNumber;   // implicit

        double decimalNumber = 25.75;
        int convertedNumber = (int)decimalNumber; // explicit

        Console.WriteLine(integerNumber);
        Console.WriteLine(doubleNumber);
        Console.WriteLine(convertedNumber);

        // 7. Exception demonstrations
        DemonstrateExceptions();
    }

    static void DisplayTrackingInformation(dynamic information)
    {
        Console.WriteLine("Value: " + information);
        Console.WriteLine("Runtime Type: " +
            ((object)information).GetType().Name);
    }

    static void DemonstrateExceptions()
    {
        Console.WriteLine("\nException Handling Demonstrations:");

        // InvalidWeightException
        try
        {
            double weight = -10;

            if (weight <= 0 || weight > 50)
            {
                throw new InvalidWeightException(
                    "Package weight must be greater than 0 and not exceed 50 kg.");
            }
        }
        catch (InvalidWeightException ex)
        {
            Console.WriteLine(ex.Message);
        }

        // DivideByZeroException
        try
        {
            int charge = 1000;
            int persons = 0;
            Console.WriteLine(charge / persons);
        }
        catch (DivideByZeroException)
        {
            Console.WriteLine("Cannot divide by zero.");
        }

        // NullReferenceException
        try
        {
            Shipment? shipment = null;
            Console.WriteLine(shipment!.ShipmentId);
        }
        catch (NullReferenceException)
        {
            Console.WriteLine("Shipment reference is empty.");
        }

        // IndexOutOfRangeException
        try
        {
            int[] numbers = { 10, 20 };
            Console.WriteLine(numbers[5]);
        }
        catch (IndexOutOfRangeException)
        {
            Console.WriteLine("Invalid array index.");
        }

        // FileNotFoundException
        try
        {
            File.ReadAllText("missing-report.txt");
        }
        catch (FileNotFoundException)
        {
            Console.WriteLine("Shipment report file not found.");
        }

        // ArgumentException and exception filter
        try
        {
            throw new ArgumentException("Invalid shipment argument.");
        }
        catch (ArgumentException ex) when (ex.Message.Contains("Invalid"))
        {
            Console.WriteLine("Exception filter handled: " + ex.Message);
        }
        finally
        {
            Console.WriteLine("Exception demonstration completed.");
        }
    }
}