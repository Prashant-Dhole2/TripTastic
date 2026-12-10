using Microsoft.EntityFrameworkCore;
using TripTastic.API.Configurations;
using TripTastic.Application.Interfaces.Admin;
using TripTastic.Application.Interfaces.Auth;
using TripTastic.Application.Interfaces.Booking;
using TripTastic.Application.Interfaces.Driver;
using TripTastic.Application.Interfaces.Payment;
using TripTastic.Application.Interfaces.Review;
using TripTastic.Application.Interfaces.Vehicle;
using TripTastic.Infrastructure.Data;
using TripTastic.Infrastructure.Services.Admin;
using TripTastic.Infrastructure.Services.Auth;
using TripTastic.Infrastructure.Services.Booking;
using TripTastic.Infrastructure.Services.Driver;
using TripTastic.Infrastructure.Services.Payment;
using TripTastic.Infrastructure.Services.Review;
using TripTastic.Infrastructure.Services.Vehicle;
  TT-026-–-Customer-Profile-Management
using TripTastic.Application.Interfaces.Customer;
using TripTastic.Infrastructure.Services.Customer;
 
var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<IDriverService, DriverService>();
builder.Services.AddScoped<IVehicleService, VehicleService>();
builder.Services.AddScoped<IAdminService, AdminService>();
builder.Services.AddScoped<IBookingService, BookingService>();
builder.Services.AddScoped<IPaymentService, PaymentService>();
builder.Services.AddScoped<IReviewService, ReviewService>();
 
builder.Services.AddScoped<ICustomerService, CustomerService>();
 
builder.Services.AddScoped<IPasswordHasher<User>, PasswordHasher<User>>();
 


builder.Services.AddTripTasticCors();

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

app.UseCors(CorsConfiguration.PolicyName);
// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();

