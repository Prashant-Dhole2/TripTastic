
using TripTastic.Application.DTOs.Customer;

namespace TripTastic.Application.Interfaces.Customer;

public interface ICustomerService
{
    Task<CustomerProfileResponse?> GetProfileAsync(int userId);

    Task<bool> UpdateProfileAsync(
        int userId,
        UpdateCustomerProfileRequest request);
}
