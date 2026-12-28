using HttpResponseHandler.Services;
using HttpResponseHandler.Exceptions;

namespace HttpResponseHandler
{
    class Program
    {
        static HttpResponseService service = new HttpResponseService();

        static void Main(string[] args)
        {
            int choice;

            do
            {
                Console.WriteLine("\n====================================");
                Console.WriteLine("     HTTP RESPONSE HANDLING SYSTEM");
                Console.WriteLine("====================================");

                Console.WriteLine("1. Simulate Successful Response");
                Console.WriteLine("2. Simulate Redirection Response");
                Console.WriteLine("3. Simulate Client-Side Error");
                Console.WriteLine("4. Simulate Server-Side Error");
                Console.WriteLine("5. Enter Custom HTTP Status Code");
                Console.WriteLine("6. Display Request History");
                Console.WriteLine("7. Display Response Statistics");
                Console.WriteLine("8. Exit");

                choice = ReadInteger("\nEnter your choice: ");

                if (choice == 6)
                {
                    service.DisplayHistory();
                    continue;
                }

                if (choice == 7)
                {
                    service.DisplayStatistics();
                    continue;
                }

                if (choice == 8)
                {
                    Console.WriteLine("Thank you for using the application.");
                    break;
                }

                if (choice < 1 || choice > 5)
                {
                    Console.WriteLine("Invalid menu choice.");
                    continue;
                }

                int statusCode = SelectStatusCode(choice);

                if (statusCode == 0)
                    continue;

                string url = ReadString("\nEnter Request URL: ");

                try
                {
                    service.ProcessRequest(statusCode, url);
                }
                catch (UnauthorizedException ex)
                    when (ex.StatusCode == 401)
                {
                    DisplayException(ex);
                    Console.WriteLine("Authentication is required.");
                }
                catch (TooManyRequestsException ex)
                    when (ex.StatusCode == 429)
                {
                    DisplayException(ex);
                    Console.WriteLine("Please wait before trying again.");
                }
                catch (ServiceUnavailableException ex)
                    when (ex.StatusCode == 503)
                {
                    DisplayException(ex);
                    Console.WriteLine("Please try again later.");
                }
                catch (GatewayTimeoutException ex)
                    when (ex.StatusCode == 504)
                {
                    DisplayException(ex);
                    Console.WriteLine("The upstream server took too long.");
                }

                // Specific client exceptions
                catch (BadRequestException ex)
                {
                    DisplayException(ex);
                }
                catch (ForbiddenException ex)
                {
                    DisplayException(ex);
                }
                catch (NotFoundException ex)
                {
                    DisplayException(ex);
                }
                catch (MethodNotAllowedException ex)
                {
                    DisplayException(ex);
                }
                catch (RequestTimeoutException ex)
                {
                    DisplayException(ex);
                }
                catch (ConflictException ex)
                {
                    DisplayException(ex);
                }
                catch (UnprocessableContentException ex)
                {
                    DisplayException(ex);
                }

                // Redirection exceptions
                catch (RedirectionException ex)
                {
                    Console.WriteLine("\n========== REDIRECTION RESPONSE ==========");
                    Console.WriteLine($"Request URL: {ex.RequestUrl}");
                    Console.WriteLine($"Status Code: {ex.StatusCode}");
                    Console.WriteLine($"Status Name: {ex.StatusName}");
                    Console.WriteLine($"Redirect URL: {ex.RedirectUrl}");
                    Console.WriteLine($"Message: {ex.Message}");

                    if (ex.StatusCode == 307 || ex.StatusCode == 308)
                    {
                        Console.WriteLine(
                            "HTTP method is preserved during this redirect.");
                    }
                }

                // General client error
                catch (ClientErrorException ex)
                {
                    DisplayException(ex);
                }

                // General server error
                catch (ServerErrorException ex)
                {
                    DisplayException(ex);
                }

                // Base custom exception
                catch (HttpResponseException ex)
                {
                    DisplayException(ex);
                }

                catch (ArgumentOutOfRangeException ex)
                {
                    Console.WriteLine("\nInvalid HTTP status code: " + ex.Message);
                }

                catch (Exception ex)
                {
                    Console.WriteLine("\nUnexpected Error: " + ex.Message);
                }

                finally
                {
                    var stats = service.GetResponseStatistics();

                    Console.WriteLine("\nRequest execution completed.");
                    Console.WriteLine($"Execution Timestamp: {DateTime.Now}");
                    Console.WriteLine(
                        $"Total Processed Requests: {stats.TotalRequests}");
                }

            } while (choice != 8);
        }

        static int SelectStatusCode(int choice)
        {
            Console.WriteLine("\nAvailable HTTP Status Codes:");

            switch (choice)
            {
                case 1:
                    Console.WriteLine("200 - OK");
                    Console.WriteLine("201 - Created");
                    Console.WriteLine("202 - Accepted");
                    Console.WriteLine("204 - No Content");
                    break;

                case 2:
                    Console.WriteLine("301 - Moved Permanently");
                    Console.WriteLine("302 - Found");
                    Console.WriteLine("303 - See Other");
                    Console.WriteLine("304 - Not Modified");
                    Console.WriteLine("307 - Temporary Redirect");
                    Console.WriteLine("308 - Permanent Redirect");
                    break;

                case 3:
                    Console.WriteLine("400 - Bad Request");
                    Console.WriteLine("401 - Unauthorized");
                    Console.WriteLine("403 - Forbidden");
                    Console.WriteLine("404 - Not Found");
                    Console.WriteLine("405 - Method Not Allowed");
                    Console.WriteLine("408 - Request Timeout");
                    Console.WriteLine("409 - Conflict");
                    Console.WriteLine("422 - Unprocessable Content");
                    Console.WriteLine("429 - Too Many Requests");
                    break;

                case 4:
                    Console.WriteLine("500 - Internal Server Error");
                    Console.WriteLine("501 - Not Implemented");
                    Console.WriteLine("502 - Bad Gateway");
                    Console.WriteLine("503 - Service Unavailable");
                    Console.WriteLine("504 - Gateway Timeout");
                    break;

                case 5:
                    Console.WriteLine("Enter any supported HTTP status code.");
                    break;
            }

            return ReadInteger("\nEnter HTTP Status Code: ");
        }

        static void DisplayException(HttpResponseException ex)
        {
            Console.WriteLine("\n========== HTTP ERROR ==========");
            Console.WriteLine($"Request URL: {ex.RequestUrl}");
            Console.WriteLine($"Status Code: {ex.StatusCode}");
            Console.WriteLine($"Status Name: {ex.StatusName}");
            Console.WriteLine($"Exception: {ex.GetType().Name}");
            Console.WriteLine($"Message: {ex.Message}");
            Console.WriteLine($"Timestamp: {ex.Timestamp}");
            Console.WriteLine("================================");
        }

        static int ReadInteger(string message)
        {
            while (true)
            {
                Console.Write(message);

                try
                {
                    return int.Parse(Console.ReadLine() ?? "");
                }
                catch (FormatException)
                {
                    Console.WriteLine("Please enter a valid number.");
                }
                catch (OverflowException)
                {
                    Console.WriteLine("Number is outside the allowed range.");
                }
            }
        }

        static string ReadString(string message)
        {
            while (true)
            {
                Console.Write(message);
                string? value = Console.ReadLine();

                if (!string.IsNullOrWhiteSpace(value))
                    return value.Trim();

                Console.WriteLine("URL cannot be empty.");
            }
        }
    }
}