using TripTastic.Application.DTOs.Booking;

namespace TripTastic.Application.Interfaces.Booking;

public interface IBookingService
{
    Task<int?> CreateBookingAsync(CreateBookingRequest request);

    Task<int?> AcceptBookingAsync(
      int bookingId,
      AcceptBookingRequest request);

    Task<int?> RejectBookingAsync(
    int bookingId,
    RejectBookingRequest request);

    Task<int?> StartTripAsync(
    int bookingId,
    StartTripRequest request);

    Task<int?> CompleteTripAsync(
    int bookingId,
    CompleteBookingRequest request);

    Task<List<CustomerBookingHistoryResponse>>
     GetCustomerBookingHistoryByUserIdAsync(int userId);

    Task<List<DriverTripHistoryResponse>>
    GetDriverTripHistoryAsync(int driverId);
}