
using Microsoft.AspNetCore.Mvc;
using TripTastic.Application.DTOs.Customer;
using TripTastic.Application.Interfaces.Customer;

namespace TripTastic.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CustomerController : ControllerBase
{
    private readonly ICustomerService _customerService;

    public CustomerController(ICustomerService customerService)
    {
        _customerService = customerService;
    }

    // Get Customer Profile
    [HttpGet("profile/{userId:int}")]
    public async Task<IActionResult> GetProfile(int userId)
    {
        var result = await _customerService.GetProfileAsync(userId);

        if (result == null)
        {
            return NotFound("Customer profile not found.");
        }

        return Ok(result);
    }

    // Update Customer Profile
    [HttpPut("profile/{userId:int}")]
    public async Task<IActionResult> UpdateProfile(
        int userId,
        UpdateCustomerProfileRequest request)
    {
        var result = await _customerService.UpdateProfileAsync(
            userId,
            request
        );

        if (!result)
        {
            return NotFound("Customer profile not found.");
        }

        return Ok("Customer profile updated successfully.");
    }
}
