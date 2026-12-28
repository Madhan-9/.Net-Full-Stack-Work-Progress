namespace HttpResponseHandler.Exceptions
{
    public class UnprocessableContentException : ClientErrorException
    {
        public UnprocessableContentException(string url)
            : base(422, "Unprocessable Content", url,
                "Request format is valid, but field values are invalid.")
        {
        }
    }
}