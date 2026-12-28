namespace HttpResponseHandler.Exceptions
{
    public class RedirectionException : HttpResponseException
    {
        public string RedirectUrl { get; set; }

        public RedirectionException(
            int code,
            string name,
            string originalUrl,
            string redirectUrl,
            string message)
            : base(code, name, originalUrl, message)
        {
            RedirectUrl = redirectUrl;
        }
    }
}