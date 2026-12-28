namespace HttpResponseHandler.Exceptions
{
    public class NotFoundException : ClientErrorException
    {
        public NotFoundException(string url)
            : base(404, "Not Found", url,
                "Requested resource does not exist.")
        {
        }
    }
}