using CourierManagement.Models;
using CourierManagement.Exceptions;

namespace CourierManagement.Services
{
    public class ShipmentService
    {
        private Shipment[] shipments = new Shipment[100];
        private Customer[] customers = new Customer[100];

        private int shipmentCount = 0;
        private int customerCount = 0;
        private int dailyBookingCount = 0;

        public void RegisterCustomer(Customer customer)
        {
            if (customerCount >= customers.Length)
                throw new InvalidOperationException("Customer storage is full.");

            customers[customerCount++] = customer;
            Console.WriteLine("Customer registered successfully.");
        }

        public void AddShipment(Shipment shipment)
        {
            if (shipmentCount >= shipments.Length)
                throw new InvalidOperationException("Shipment storage is full.");

            if (dailyBookingCount >= 20)
            {
                throw new DeliveryLimitExceededException(
                    "Daily shipment booking limit exceeded.");
            }

            if (shipment.Weight <= 0 || shipment.Weight > 50)
            {
                throw new InvalidWeightException(
                    "Package weight must be greater than 0 and not exceed 50 kg.");
            }

            if (string.IsNullOrWhiteSpace(shipment.Destination) ||
                shipment.Source.Equals(shipment.Destination,
                    StringComparison.OrdinalIgnoreCase))
            {
                throw new InvalidDestinationException(
                    "Please provide a valid shipment destination.");
            }

            shipments[shipmentCount++] = shipment;
            dailyBookingCount++;

            Console.WriteLine("\nShipment booked successfully!");
        }

        public Shipment FindShipment(string id)
        {
            for (int i = 0; i < shipmentCount; i++)
            {
                if (shipments[i].ShipmentId == id)
                    return shipments[i];
            }

            throw new ShipmentNotFoundException(
                "Shipment not found. Please enter a valid shipment ID.");
        }

        public void DisplayAllShipments()
        {
            if (shipmentCount == 0)
            {
                Console.WriteLine("No shipments available.");
                return;
            }

            for (int i = 0; i < shipmentCount; i++)
            {
                shipments[i].DisplayShipmentDetails();
            }
        }

        // Early binding: method overloading

        public decimal CalculateCharge(double weight)
        {
            return (decimal)weight * 50;
        }

        public decimal CalculateCharge(double weight, double distance)
        {
            return (decimal)weight * 50 + (decimal)distance * 2;
        }

        public decimal CalculateCharge(
            double weight,
            double distance,
            decimal insuranceCharge)
        {
            return (decimal)weight * 50
                   + (decimal)distance * 2
                   + insuranceCharge;
        }

        // Named tuple for shipment bill

        public (decimal Subtotal, decimal GSTAmount, decimal FinalAmount)
            CalculateShipmentBill(
                decimal deliveryCharge,
                decimal insuranceCharge,
                decimal customsCharge)
        {
            decimal subtotal = deliveryCharge
                               + insuranceCharge
                               + customsCharge;

            decimal gst = subtotal * 18 / 100;
            decimal finalAmount = subtotal + gst;

            return (subtotal, gst, finalAmount);
        }

        // Tuple for shipment statistics

        public (int TotalShipments, int DeliveredShipments,
                int PendingShipments, int CancelledShipments)
            GetShipmentStatistics()
        {
            int delivered = 0;
            int pending = 0;
            int cancelled = 0;

            for (int i = 0; i < shipmentCount; i++)
            {
                switch (shipments[i].DeliveryStatus)
                {
                    case "Delivered":
                        delivered++;
                        break;

                    case "Cancelled":
                        cancelled++;
                        break;

                    default:
                        pending++;
                        break;
                }
            }

            return (shipmentCount, delivered, pending, cancelled);
        }

        public void DisplayStatistics()
        {
            var statistics = GetShipmentStatistics();

            Console.WriteLine("\n--- Shipment Statistics ---");
            Console.WriteLine($"Total: {statistics.TotalShipments}");
            Console.WriteLine($"Delivered: {statistics.DeliveredShipments}");
            Console.WriteLine($"Pending: {statistics.PendingShipments}");
            Console.WriteLine($"Cancelled: {statistics.CancelledShipments}");

            // Tuple deconstruction
            var (total, delivered, pending, cancelled) =
                GetShipmentStatistics();

            Console.WriteLine("\nUsing tuple deconstruction:");
            Console.WriteLine($"{total}, {delivered}, {pending}, {cancelled}");
        }

        public void CancelShipment(string id)
        {
            Shipment shipment = FindShipment(id);

            if (shipment.DeliveryStatus == "Delivered")
            {
                throw new ArgumentException(
                    "A delivered shipment cannot be cancelled.");
            }

            shipment.UpdateDeliveryStatus("Cancelled");
            Console.WriteLine("Shipment cancelled successfully.");
        }

        public void DisplayAllCustomers()
        {
            for (int i = 0; i < customerCount; i++)
            {
                Console.WriteLine(customers[i]);
            }
        }
    }
}