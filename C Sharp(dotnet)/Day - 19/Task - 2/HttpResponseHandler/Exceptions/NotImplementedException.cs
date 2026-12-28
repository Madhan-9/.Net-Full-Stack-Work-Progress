namespace HttpResponseHandler.Exceptions
{
    public class NotImplementedException : ServerErrorException
    {
        public NotImplementedException(string url)
            : base(501, "Not Implemented", url,
                "Requested functionality is not supported by the server.")
        {
        }
    }
}