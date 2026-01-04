using AISolutionsAPI.Data;
using AISolutionsAPI.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
 using AISolutionsAPI.Data;
using AISolutionsAPI.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using Microsoft.Data.SqlClient;

var builder = WebApplication.CreateBuilder(args);

// ============================================================================
// STARTUP DATABASE CONNECTION VERIFICATION
// ============================================================================
Console.WriteLine("");
Console.WriteLine("===========================================");
Console.WriteLine("🚀 AI SOLUTIONS API STARTING");
Console.WriteLine($"🚀 Current Time: {DateTime.Now}");
Console.WriteLine("===========================================");

// Get connection string
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
Console.WriteLine($"📊 Connection String: {connectionString}");
Console.WriteLine("===========================================");

// Test database connection immediately on startup
try
{
    Console.WriteLine("📊 Testing database connection...");
    using (var conn = new SqlConnection(connectionString))
    {
        conn.Open();
        Console.WriteLine("✅ Database connection SUCCESSFUL!");

        // Get database name
        using (var cmd = new SqlCommand("SELECT DB_NAME()", conn))
        {
            var dbName = cmd.ExecuteScalar()?.ToString();
            Console.WriteLine($"✅ Connected to database: {dbName}");
        }

        // Check if EventRegistrations table exists
        using (var cmd = new SqlCommand("SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'EventRegistrations'", conn))
        {
            var tableExists = Convert.ToInt32(cmd.ExecuteScalar()) > 0;
            if (tableExists)
            {
                Console.WriteLine("✅ EventRegistrations table EXISTS");
            }
            else
            {
                Console.WriteLine("❌ EventRegistrations table DOES NOT EXIST!");
            }
        }

        // Get column names from EventRegistrations table
        Console.WriteLine("===========================================");
        Console.WriteLine("📋 EventRegistrations table columns:");
        using (var cmd = new SqlCommand(@"
            SELECT COLUMN_NAME, DATA_TYPE, IS_NULLABLE 
            FROM INFORMATION_SCHEMA.COLUMNS 
            WHERE TABLE_NAME = 'EventRegistrations' 
            ORDER BY ORDINAL_POSITION", conn))
        {
            using (var reader = cmd.ExecuteReader())
            {
                int colCount = 0;
                while (reader.Read())
                {
                    colCount++;
                    var colName = reader.GetString(0);
                    var dataType = reader.GetString(1);
                    var nullable = reader.GetString(2);
                    Console.WriteLine($"   {colCount}. {colName} ({dataType}) - Nullable: {nullable}");
                }

                if (colCount == 0)
                {
                    Console.WriteLine("   ❌ NO COLUMNS FOUND!");
                }
            }
        }

        // Count records in EventRegistrations
        using (var cmd = new SqlCommand("SELECT COUNT(*) FROM EventRegistrations", conn))
        {
            var count = cmd.ExecuteScalar();
            Console.WriteLine($"✅ EventRegistrations has {count} records");
        }

        // Test the exact SELECT query that the API will use
        Console.WriteLine("===========================================");
        Console.WriteLine("🔍 Testing SELECT query...");
        using (var cmd = new SqlCommand(@"
            SELECT 
                Id, 
                Name, 
                Email, 
                Phone, 
                EventId, 
                Company, 
                DietaryRequirements, 
                RegistrationDate, 
                Status 
            FROM EventRegistrations 
            ORDER BY RegistrationDate DESC", conn))
        {
            using (var reader = cmd.ExecuteReader())
            {
                Console.WriteLine("✅ SELECT query executed successfully!");
                Console.WriteLine($"✅ Query returned {reader.FieldCount} columns");

                // Show first record if exists
                if (reader.Read())
                {
                    Console.WriteLine("✅ Sample record:");
                    Console.WriteLine($"   Id: {reader["Id"]}");
                    Console.WriteLine($"   Name: {reader["Name"]}");
                    Console.WriteLine($"   Email: {reader["Email"]}");
                    Console.WriteLine($"   EventId: {reader["EventId"]}");
                    Console.WriteLine($"   DietaryRequirements: {(reader["DietaryRequirements"] != DBNull.Value ? reader["DietaryRequirements"] : "NULL")}");
                    Console.WriteLine($"   RegistrationDate: {reader["RegistrationDate"]}");
                }
            }
        }

        conn.Close();
    }

    Console.WriteLine("===========================================");
    Console.WriteLine("✅✅✅ DATABASE VERIFICATION COMPLETE ✅✅✅");
    Console.WriteLine("===========================================");
    Console.WriteLine("");
}
catch (Exception ex)
{
    Console.WriteLine("===========================================");
    Console.WriteLine("❌❌❌ DATABASE CONNECTION FAILED ❌❌❌");
    Console.WriteLine("===========================================");
    Console.WriteLine($"Error Type: {ex.GetType().Name}");
    Console.WriteLine($"Error Message: {ex.Message}");
    Console.WriteLine($"Stack Trace: {ex.StackTrace}");

    if (ex.InnerException != null)
    {
        Console.WriteLine($"Inner Exception: {ex.InnerException.Message}");
    }

    Console.WriteLine("===========================================");
    Console.WriteLine("");
}

// ============================================================================
// ADD SERVICES TO THE CONTAINER
// ============================================================================
Console.WriteLine("📦 Registering services...");

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Register Services
builder.Services.AddScoped<DatabaseHelper>();
builder.Services.AddScoped<InquiryService>();
builder.Services.AddScoped<EventService>();
builder.Services.AddScoped<NewsletterService>();
builder.Services.AddScoped<AuthService>();

Console.WriteLine("✅ Services registered");

// ============================================================================
// CONFIGURE CORS
// ============================================================================
Console.WriteLine("🌐 Configuring CORS...");

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular",
        policy => policy
            .WithOrigins("http://localhost:4200")
            .AllowAnyMethod()
            .AllowAnyHeader()
            .AllowCredentials());
});

Console.WriteLine("✅ CORS configured");

// ============================================================================
// CONFIGURE JWT AUTHENTICATION
// ============================================================================
Console.WriteLine("🔐 Configuring JWT Authentication...");

var jwtSecret = builder.Configuration["JwtSettings:Secret"]
    ?? throw new InvalidOperationException("JWT Secret not configured");
var jwtIssuer = builder.Configuration["JwtSettings:Issuer"] ?? "AISolutionsAPI";
var jwtAudience = builder.Configuration["JwtSettings:Audience"] ?? "AISolutionsClient";

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = jwtIssuer,
            ValidAudience = jwtAudience,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSecret))
        };
    });

Console.WriteLine("✅ JWT Authentication configured");

// ============================================================================
// BUILD THE APP
// ============================================================================
var app = builder.Build();

Console.WriteLine("===========================================");
Console.WriteLine("🏗️ Building application...");

// ============================================================================
// CONFIGURE THE HTTP REQUEST PIPELINE
// ============================================================================
if (app.Environment.IsDevelopment())
{
    Console.WriteLine("🔧 Development mode - Enabling Swagger");
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowAngular");
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

Console.WriteLine("===========================================");
Console.WriteLine("✅✅✅ APPLICATION READY ✅✅✅");
Console.WriteLine($"✅ Listening on: https://localhost:7290");
Console.WriteLine($"✅ Swagger UI: https://localhost:7290/swagger");
Console.WriteLine("===========================================");
Console.WriteLine("");

app.Run();