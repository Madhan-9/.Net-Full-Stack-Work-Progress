using HttpResponseHandler.Models;
using HttpResponseHandler.Exceptions;

using HttpNotImplementedException =
    HttpResponseHandler.Exceptions.NotImplementedException;

namespace HttpResponseHandler.Services
{
    public class HttpResponseService
    {
        private int totalRequests;
        private int successfulResponses;
        private int redirectionResponses;
        private int clientErrors;
        private int serverErrors;

        private readonly List<string> requestHistory = new();

        private readonly Dictionary<string, string> cache = new()
        {
            { "/api/profile", "Cached profile information" }
        };

        public ApiResponse HandleResponse(
            int statusCode,
            string requestUrl = "/api/resource")
        {
            totalRequests++;

            try
            {
                ApiResponse? response = null;

                switch (statusCode)
                {
                    // Successful responses
                    case 200:
                        response = CreateSuccess(
                            200, "OK", "Request processed successfully.",
                            new { Name = "Ravi Kumar" });
                        break;

                    case 201:
                        response = CreateSuccess(
                            201, "Created", "Resource created successfully.",
                            new { Id = 101 });
                        break;

                    case 202:
                        response = CreateSuccess(
                            202, "Accepted", "Request accepted for processing.",
                            "Processing");
                        break;

                    case 204:
                        response = CreateSuccess(
                            204, "No Content", "Request successful. No content returned.",
                            null);
                        break;

                    // Redirection responses
                    case 301:
                        throw new MovedPermanentlyException(
                            requestUrl, "/api/v2/resource");

                    case 302:
                        throw new FoundRedirectException(
                            requestUrl, "/api/temp/resource");

                    case 303:
                        throw new SeeOtherException(
                            requestUrl, "/api/result");

                    case 304:
                        if (cache.TryGetValue(requestUrl, out string? cachedData))
                        {
                            response = CreateSuccess(
                                304, "Not Modified",
                                "Resource has not changed. Reusing cached response.",
                                cachedData);
                        }
                        else
                        {
                            response = CreateSuccess(
                                304, "Not Modified",
                                "No updated content is available.",
                                null);
                        }
                        break;

                    case 307:
                        throw new TemporaryRedirectException(
                            requestUrl, "/api/temp/resource");

                    case 308:
                        throw new PermanentRedirectException(
                            requestUrl, "/api/v2/resource");

                    // Client-side errors
                    case 400:
                        throw new BadRequestException(requestUrl);

                    case 401:
                        throw new UnauthorizedException(requestUrl);

                    case 403:
                        throw new ForbiddenException(requestUrl);

                    case 404:
                        throw new NotFoundException(requestUrl);

                    case 405:
                        throw new MethodNotAllowedException(requestUrl);

                    case 408:
                        throw new RequestTimeoutException(requestUrl);

                    case 409:
                        throw new ConflictException(requestUrl);

                    case 422:
                        throw new UnprocessableContentException(requestUrl);

                    case 429:
                        throw new TooManyRequestsException(requestUrl);

                    // Server-side errors
                    case 500:
                        throw new InternalServerErrorException(requestUrl);

                    case 501:
                        throw new HttpNotImplementedException(requestUrl);

                    case 502:
                        throw new BadGatewayException(requestUrl);

                    case 503:
                        throw new ServiceUnavailableException(requestUrl);

                    case 504:
                        throw new GatewayTimeoutException(requestUrl);

                    default:
                        throw new ArgumentOutOfRangeException(
                            nameof(statusCode),
                            "Unsupported HTTP status code.");
                }

                if (statusCode >= 200 && statusCode <= 299)
                    successfulResponses++;

                if (statusCode == 304)
                    redirectionResponses++;

                requestHistory.Add(
                    $"{statusCode} - {response.StatusName} - {requestUrl}");

                return response;
            }
            catch (RedirectionException)
            {
                redirectionResponses++;
                requestHistory.Add($"{statusCode} - Redirection - {requestUrl}");
                throw;
            }
            catch (ClientErrorException)
            {
                clientErrors++;
                requestHistory.Add($"{statusCode} - Client Error - {requestUrl}");
                throw;
            }
            catch (ServerErrorException)
            {
                serverErrors++;
                requestHistory.Add($"{statusCode} - Server Error - {requestUrl}");
                throw;
            }
        }

        private ApiResponse CreateSuccess(
            int code,
            string name,
            string message,
            object? data)
        {
            return new ApiResponse(
                code,
                name,
                message,
                data,
                DateTime.Now);
        }

        public void ProcessRequest(int statusCode, string url)
        {
            ApiResponse response = HandleResponse(statusCode, url);
            DisplayResponse(response);
        }

        public void DisplayResponse(ApiResponse response)
        {
            Console.WriteLine("\n========== HTTP RESPONSE ==========");
            Console.WriteLine($"Status Code: {response.StatusCode}");
            Console.WriteLine($"Status Name: {response.StatusName}");
            Console.WriteLine($"Message: {response.Message}");
            Console.WriteLine($"Data: {response.Data ?? "null"}");
            Console.WriteLine($"Timestamp: {response.Timestamp}");
            Console.WriteLine("===================================");
        }

        public void ValidateRequest(bool isValid, string url)
        {
            if (!isValid)
                throw new BadRequestException(url);
        }

        public void AuthenticateUser(bool hasToken, string url)
        {
            if (!hasToken)
                throw new UnauthorizedException(url);
        }

        public void AuthorizeUser(bool isAdmin, string url)
        {
            if (!isAdmin)
                throw new ForbiddenException(url);
        }

        public void FindResource(bool exists, string url)
        {
            if (!exists)
                throw new NotFoundException(url);
        }

        public void RedirectRequest(
            string originalUrl,
            string redirectUrl,
            bool permanent)
        {
            if (permanent)
            {
                throw new MovedPermanentlyException(
                    originalUrl, redirectUrl);
            }

            throw new TemporaryRedirectException(
                originalUrl, redirectUrl);
        }

        public (int TotalRequests,
                int SuccessfulResponses,
                int RedirectionResponses,
                int ClientErrors,
                int ServerErrors) GetResponseStatistics()
        {
            return (
                totalRequests,
                successfulResponses,
                redirectionResponses,
                clientErrors,
                serverErrors
            );
        }

        public void DisplayHistory()
        {
            Console.WriteLine("\n========== REQUEST HISTORY ==========");

            if (requestHistory.Count == 0)
            {
                Console.WriteLine("No requests processed.");
                return;
            }

            foreach (string item in requestHistory)
            {
                Console.WriteLine(item);
            }
        }

        public void DisplayStatistics()
        {
            var stats = GetResponseStatistics();

            Console.WriteLine("\n========== RESPONSE STATISTICS ==========");
            Console.WriteLine($"Total Requests: {stats.TotalRequests}");
            Console.WriteLine($"Successful Responses: {stats.SuccessfulResponses}");
            Console.WriteLine($"Redirection Responses: {stats.RedirectionResponses}");
            Console.WriteLine($"Client Errors: {stats.ClientErrors}");
            Console.WriteLine($"Server Errors: {stats.ServerErrors}");
        }
    }
}