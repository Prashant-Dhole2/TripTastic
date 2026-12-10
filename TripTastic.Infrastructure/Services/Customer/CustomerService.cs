
using Microsoft.EntityFrameworkCore;
using TripTastic.Application.DTOs.Customer;
using TripTastic.Application.Interfaces.Customer;
using TripTastic.Infrastructure.Data;

namespace TripTastic.Infrastructure.Services.Customer;

public class CustomerService : ICustomerService
{
    private readonly ApplicationDbContext _context;

    public CustomerService(ApplicationDbContext context)
    {
        _context = context;
    }

    // Get Customer Profile
    public async Task<CustomerProfileResponse?> GetProfileAsync(int userId)
    {
        var user = await _context.Users
            .FirstOrDefaultAsync(x => x.Id == userId && x.IsActive);

        if (user == null)
        {
            return null;
        }

        var customer = await _context.Customers
            .FirstOrDefaultAsync(x => x.UserId == userId);

        if (customer == null)
        {
            return null;
        }

        return new CustomerProfileResponse
        {
            UserId = user.Id,
            FirstName = user.FirstName,
            LastName = user.LastName,
            Email = user.Email,
            PhoneNumber = user.PhoneNumber,
            DateOfBirth = customer.DateOfBirth,
            Gender = customer.Gender
        };
    }

    // Update Customer Profile
    public async Task<bool> UpdateProfileAsync(
        int userId,
        UpdateCustomerProfileRequest request)
    {
        var user = await _context.Users
            .FirstOrDefaultAsync(x => x.Id == userId && x.IsActive);

        if (user == null)
        {
            return false;
        }

        var customer = await _context.Customers
            .FirstOrDefaultAsync(x => x.UserId == userId);

        if (customer == null)
        {
            return false;
        }

        user.FirstName = request.FirstName;
        user.LastName = request.LastName;
        user.PhoneNumber = request.PhoneNumber;

        customer.DateOfBirth = request.DateOfBirth;
        customer.Gender = request.Gender;

        await _context.SaveChangesAsync();

        return true;
    }
}
