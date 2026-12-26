public class RentalConfiguration
{
    public decimal DefaultGstRate { get; private set; }
    public int MaximumRentalDays { get; private set; }

    private RentalConfiguration()
    {
        DefaultGstRate = 18m;
        MaximumRentalDays = 30;
    }

    public static RentalConfiguration CreateConfiguration()
    {
        return new RentalConfiguration();
    }
}