using CourierManagement.Interfaces;

namespace CourierManagement.Models
{
    public class ExpressShipment : DomesticShipment,
        ITrackable, IDeliverable
    {
        public string PriorityLevel { get; set; }
        public int ExpectedDeliveryHours { get; set; }

        public ExpressShipment(
            string id,
            string sender,
            string receiver,
            string source,
            string destination,
            double weight,
            double distance,
            string state,
            string priority,
            int hours)
            : base(id, sender, receiver, source, destination,
                  weight, distance, state)
        {
            PriorityLevel = priority;
            ExpectedDeliveryHours = hours;
        }

        public override decimal CalculateDeliveryCharge()
        {
            return base.CalculateDeliveryCharge() + 200;
        }

        public override void DisplayShipmentDetails()
        {
            base.DisplayShipmentDetails();

            Console.WriteLine($"Priority: {PriorityLevel}");
            Console.WriteLine($"Expected Delivery: {ExpectedDeliveryHours} hours");
        }

        public void TrackShipment()
        {
            Console.WriteLine($"Tracking Express Shipment: {ShipmentId}");
            Console.WriteLine($"Current Status: {DeliveryStatus}");
        }

        public string GetCurrentLocation()
        {
            return DeliveryStatus == "Delivered"
                ? Destination
                : Source;
        }

        public void DeliverShipment()
        {
            UpdateDeliveryStatus("Delivered");
            Console.WriteLine("Express shipment delivered successfully.");
        }

        public new void UpdateDeliveryStatus(string status)
        {
            base.UpdateDeliveryStatus(status);
        }
    }
}