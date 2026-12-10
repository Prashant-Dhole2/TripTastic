
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using TripTastic.API.Configurations;
using TripTastic.Application.Interfaces.Admin;
using TripTastic.Application.Interfaces.Auth;
using TripTastic.Application.Interfaces.Booking;
using TripTastic.Application.Interfaces.Customer;
using TripTastic.Application.Interfaces.Driver;
using TripTastic.Application.Interfaces.Payment;
using TripTastic.Application.Interfaces.Review;
using TripTastic.Application.Interfaces.Vehicle;
using TripTastic.Domain.Entities;
using TripTastic.Infrastructure.Data;
using TripTastic.Infrastructure.Services;
using TripTastic.Infrastructure.Services.Admin;
using TripTastic.Infrastructure.Services.Auth;
using TripTastic.Infrastructure.Services.Booking;
using TripTastic.Infrastructure.Services.Customer;
using TripTastic.Infrastructure.Services.Driver;
using TripTastic.Infrastructure.Services.Payment;
using TripTastic.Infrastructure.Services.Review;
using TripTastic.Infrastructure.Services.Vehicle;

var builder = WebApplication.CreateBuilder(args);

// Database Configuration
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")));

// Authentication Services
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<IPasswordHasher<User>, PasswordHasher<User>>();

// Customer Services
builder.Services.AddScoped<ICustomerService, CustomerService>();

// Driver Services
builder.Services.AddScoped<IDriverService, DriverService>();

// Vehicle Services
builder.Services.AddScoped<IVehicleService, VehicleService>();

// Booking Services
builder.Services.AddScoped<IBookingService, BookingService>();

// Payment Services
builder.Services.AddScoped<IPaymentService, PaymentService>();

// Review Services
builder.Services.AddScoped<IReviewService, ReviewService>();

// Admin Services
builder.Services.AddScoped<IAdminService, AdminService>();

// CORS Configuration
builder.Services.AddTripTasticCors();

// Controllers and Swagger
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Middleware Configuration
app.UseCors(CorsConfiguration.PolicyName);

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
