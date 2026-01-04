using AISolutionsAPI.Models;
using AISolutionsAPI.Data;
using System.Data;

namespace AISolutionsAPI.Services
{
    public class EventService
    {
        private readonly DatabaseHelper _db;

        public EventService(DatabaseHelper db)
        {
            _db = db;
        }

        /// <summary>
        /// Get all event registrations with comprehensive debugging
        /// </summary>
        public async Task<List<EventRegistration>> GetAllRegistrationsAsync()
        {
            try
            {
                Console.WriteLine("===========================================");
                Console.WriteLine("📅 GetAllRegistrationsAsync STARTED");
                Console.WriteLine($"📅 Timestamp: {DateTime.Now}");
                Console.WriteLine("===========================================");

                var query = @"SELECT 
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
                ORDER BY RegistrationDate DESC";

                Console.WriteLine($"📅 Executing SQL Query:");
                Console.WriteLine(query);
                Console.WriteLine("===========================================");

                DataTable result;

                try
                {
                    result = await _db.ExecuteQueryAsync(query);
                    Console.WriteLine($"✅ Query executed successfully!");
                    Console.WriteLine($"✅ Rows returned: {result.Rows.Count}");
                    Console.WriteLine($"✅ Columns in result: {result.Columns.Count}");

                    // Log all column names
                    Console.WriteLine("📋 Column names in result:");
                    foreach (DataColumn col in result.Columns)
                    {
                        Console.WriteLine($"   - {col.ColumnName} ({col.DataType.Name})");
                    }
                    Console.WriteLine("===========================================");
                }
                catch (Exception queryEx)
                {
                    Console.WriteLine("❌❌❌ SQL QUERY FAILED! ❌❌❌");
                    Console.WriteLine($"Error Type: {queryEx.GetType().Name}");
                    Console.WriteLine($"Error Message: {queryEx.Message}");
                    Console.WriteLine($"Stack Trace: {queryEx.StackTrace}");

                    if (queryEx.InnerException != null)
                    {
                        Console.WriteLine($"Inner Exception Type: {queryEx.InnerException.GetType().Name}");
                        Console.WriteLine($"Inner Exception Message: {queryEx.InnerException.Message}");
                        Console.WriteLine($"Inner Stack Trace: {queryEx.InnerException.StackTrace}");
                    }

                    Console.WriteLine("===========================================");
                    throw;
                }

                var registrations = new List<EventRegistration>();

                if (result.Rows.Count == 0)
                {
                    Console.WriteLine("⚠️ No rows returned from database");
                    Console.WriteLine("===========================================");
                    return registrations;
                }

                Console.WriteLine($"📅 Starting to map {result.Rows.Count} rows...");

                int rowNumber = 0;
                foreach (DataRow row in result.Rows)
                {
                    rowNumber++;
                    try
                    {
                        Console.WriteLine($"--- Processing row {rowNumber}/{result.Rows.Count} ---");

                        // Log all values in this row
                        Console.WriteLine($"  Id: {(row["Id"] != DBNull.Value ? row["Id"].ToString() : "NULL")}");
                        Console.WriteLine($"  Name: {(row["Name"] != DBNull.Value ? row["Name"].ToString() : "NULL")}");
                        Console.WriteLine($"  Email: {(row["Email"] != DBNull.Value ? row["Email"].ToString() : "NULL")}");
                        Console.WriteLine($"  Phone: {(row["Phone"] != DBNull.Value ? row["Phone"].ToString() : "NULL")}");
                        Console.WriteLine($"  EventId: {(row["EventId"] != DBNull.Value ? row["EventId"].ToString() : "NULL")}");
                        Console.WriteLine($"  Company: {(row["Company"] != DBNull.Value ? row["Company"].ToString() : "NULL")}");
                        Console.WriteLine($"  DietaryRequirements: {(row["DietaryRequirements"] != DBNull.Value ? row["DietaryRequirements"].ToString() : "NULL")}");
                        Console.WriteLine($"  RegistrationDate: {(row["RegistrationDate"] != DBNull.Value ? row["RegistrationDate"].ToString() : "NULL")}");
                        Console.WriteLine($"  Status: {(row["Status"] != DBNull.Value ? row["Status"].ToString() : "NULL")}");

                        var registration = new EventRegistration
                        {
                            Id = row["Id"] != DBNull.Value ? Convert.ToInt32(row["Id"]) : 0,
                            Name = row["Name"] != DBNull.Value ? row["Name"].ToString()! : "",
                            Email = row["Email"] != DBNull.Value ? row["Email"].ToString()! : "",
                            Phone = row["Phone"] != DBNull.Value ? row["Phone"].ToString()! : "",
                            EventId = row["EventId"] != DBNull.Value ? Convert.ToInt32(row["EventId"]) : 0,
                            Company = row["Company"] != DBNull.Value ? row["Company"].ToString() : null,
                            DietaryRequirements = row["DietaryRequirements"] != DBNull.Value ? row["DietaryRequirements"].ToString() : null,
                            RegistrationDate = row["RegistrationDate"] != DBNull.Value ? Convert.ToDateTime(row["RegistrationDate"]) : DateTime.Now,
                            Status = row["Status"] != DBNull.Value ? row["Status"].ToString()! : "registered"
                        };

                        registrations.Add(registration);
                        Console.WriteLine($"✅ Row {rowNumber} mapped successfully: {registration.Email}");
                    }
                    catch (Exception rowEx)
                    {
                        Console.WriteLine($"❌ Error mapping row {rowNumber}:");
                        Console.WriteLine($"   Error Type: {rowEx.GetType().Name}");
                        Console.WriteLine($"   Error Message: {rowEx.Message}");
                        Console.WriteLine($"   Stack trace: {rowEx.StackTrace}");

                        if (rowEx.InnerException != null)
                        {
                            Console.WriteLine($"   Inner Exception: {rowEx.InnerException.Message}");
                        }
                    }
                }

                Console.WriteLine("===========================================");
                Console.WriteLine($"✅✅✅ COMPLETED SUCCESSFULLY!");
                Console.WriteLine($"✅ Total registrations returned: {registrations.Count}");
                Console.WriteLine($"✅ Timestamp: {DateTime.Now}");
                Console.WriteLine("===========================================");

                return registrations;
            }
            catch (Exception ex)
            {
                Console.WriteLine("===========================================");
                Console.WriteLine("❌❌❌ CRITICAL ERROR IN GetAllRegistrationsAsync ❌❌❌");
                Console.WriteLine("===========================================");
                Console.WriteLine($"Error Type: {ex.GetType().Name}");
                Console.WriteLine($"Error Message: {ex.Message}");
                Console.WriteLine($"Stack Trace: {ex.StackTrace}");

                if (ex.InnerException != null)
                {
                    Console.WriteLine($"Inner Exception Type: {ex.InnerException.GetType().Name}");
                    Console.WriteLine($"Inner Exception Message: {ex.InnerException.Message}");
                    Console.WriteLine($"Inner Stack Trace: {ex.InnerException.StackTrace}");
                }

                Console.WriteLine("===========================================");
                throw;
            }
        }

        /// <summary>
        /// Get registration by ID
        /// </summary>
        public async Task<EventRegistration?> GetRegistrationByIdAsync(int id)
        {
            try
            {
                Console.WriteLine($"📅 GetRegistrationByIdAsync - ID: {id}");

                var query = @"SELECT 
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
                WHERE Id = @Id";

                var parameters = new Dictionary<string, object> { { "@Id", id } };
                var result = await _db.ExecuteQueryAsync(query, parameters);

                if (result.Rows.Count == 0)
                {
                    Console.WriteLine($"⚠️ Registration with ID {id} not found");
                    return null;
                }

                var row = result.Rows[0];
                var registration = new EventRegistration
                {
                    Id = Convert.ToInt32(row["Id"]),
                    Name = row["Name"].ToString()!,
                    Email = row["Email"].ToString()!,
                    Phone = row["Phone"] != DBNull.Value ? row["Phone"].ToString()! : "",
                    EventId = row["EventId"] != DBNull.Value ? Convert.ToInt32(row["EventId"]) : 0,
                    Company = row["Company"] != DBNull.Value ? row["Company"].ToString() : null,
                    DietaryRequirements = row["DietaryRequirements"] != DBNull.Value ? row["DietaryRequirements"].ToString() : null,
                    RegistrationDate = row["RegistrationDate"] != DBNull.Value ? Convert.ToDateTime(row["RegistrationDate"]) : DateTime.Now,
                    Status = row["Status"] != DBNull.Value ? row["Status"].ToString()! : "registered"
                };

                Console.WriteLine($"✅ Registration {id} retrieved successfully");
                return registration;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ GetRegistrationByIdAsync Error: {ex.Message}");
                Console.WriteLine($"❌ Stack Trace: {ex.StackTrace}");
                throw;
            }
        }

        /// <summary>
        /// Register for event
        /// </summary>
        public async Task<int> RegisterAsync(
            string name,
            string email,
            string phone,
            int eventId,
            string? company,
            string? dietaryRequirements)
        {
            try
            {
                Console.WriteLine("===========================================");
                Console.WriteLine($"📅 RegisterAsync STARTED");
                Console.WriteLine($"📅 Name: {name}");
                Console.WriteLine($"📅 Email: {email}");
                Console.WriteLine($"📅 Phone: {phone}");
                Console.WriteLine($"📅 EventId: {eventId}");
                Console.WriteLine($"📅 Company: {company ?? "NULL"}");
                Console.WriteLine($"📅 DietaryRequirements: {dietaryRequirements ?? "NULL"}");
                Console.WriteLine("===========================================");

                var query = @"INSERT INTO EventRegistrations 
                    (Name, Email, Phone, EventId, Company, DietaryRequirements, RegistrationDate, Status)
                    VALUES 
                    (@Name, @Email, @Phone, @EventId, @Company, @DietaryRequirements, GETDATE(), 'registered');
                    SELECT CAST(SCOPE_IDENTITY() as int);";

                var parameters = new Dictionary<string, object>
                {
                    { "@Name", name },
                    { "@Email", email },
                    { "@Phone", phone ?? "" },
                    { "@EventId", eventId },
                    { "@Company", (object?)company ?? DBNull.Value },
                    { "@DietaryRequirements", (object?)dietaryRequirements ?? DBNull.Value }
                };

                Console.WriteLine("📅 Executing INSERT query...");
                var result = await _db.ExecuteScalarAsync(query, parameters);
                int newId = Convert.ToInt32(result);

                Console.WriteLine($"✅ Registration created successfully!");
                Console.WriteLine($"✅ New ID: {newId}");
                Console.WriteLine("===========================================");

                return newId;
            }
            catch (Exception ex)
            {
                Console.WriteLine("❌❌❌ RegisterAsync FAILED ❌❌❌");
                Console.WriteLine($"Error Type: {ex.GetType().Name}");
                Console.WriteLine($"Error Message: {ex.Message}");
                Console.WriteLine($"Stack Trace: {ex.StackTrace}");

                if (ex.InnerException != null)
                {
                    Console.WriteLine($"Inner Exception: {ex.InnerException.Message}");
                }

                Console.WriteLine("===========================================");
                throw;
            }
        }

        /// <summary>
        /// Update registration status
        /// </summary>
        public async Task<bool> UpdateStatusAsync(int id, string status)
        {
            try
            {
                Console.WriteLine($"📅 UpdateStatusAsync - ID: {id}, Status: {status}");

                var query = "UPDATE EventRegistrations SET Status = @Status WHERE Id = @Id";
                var parameters = new Dictionary<string, object>
                {
                    { "@Id", id },
                    { "@Status", status }
                };

                var rowsAffected = await _db.ExecuteNonQueryAsync(query, parameters);

                if (rowsAffected > 0)
                {
                    Console.WriteLine($"✅ Status updated successfully for ID {id}");
                    return true;
                }
                else
                {
                    Console.WriteLine($"⚠️ No rows affected when updating ID {id}");
                    return false;
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ UpdateStatusAsync Error: {ex.Message}");
                Console.WriteLine($"❌ Stack Trace: {ex.StackTrace}");
                throw;
            }
        }

        /// <summary>
        /// Delete registration
        /// </summary>
        public async Task<bool> DeleteRegistrationAsync(int id)
        {
            try
            {
                Console.WriteLine($"📅 DeleteRegistrationAsync - ID: {id}");

                var query = "DELETE FROM EventRegistrations WHERE Id = @Id";
                var parameters = new Dictionary<string, object> { { "@Id", id } };
                var rowsAffected = await _db.ExecuteNonQueryAsync(query, parameters);

                if (rowsAffected > 0)
                {
                    Console.WriteLine($"✅ Registration deleted successfully: ID {id}");
                    return true;
                }
                else
                {
                    Console.WriteLine($"⚠️ No rows affected when deleting ID {id}");
                    return false;
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ DeleteRegistrationAsync Error: {ex.Message}");
                Console.WriteLine($"❌ Stack Trace: {ex.StackTrace}");
                throw;
            }
        }
    }
}