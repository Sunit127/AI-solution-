using AISolutionsAPI.Models;
using AISolutionsAPI.Data;
using System.Data;

namespace AISolutionsAPI.Services
{
    public class NewsletterService
    {
        private readonly DatabaseHelper _db;

        public NewsletterService(DatabaseHelper db)
        {
            _db = db;
        }

        public async Task<List<NewsletterSubscriber>> GetAllSubscribersAsync()
        {
            try
            {
                var query = @"
                    SELECT 
                        Id, 
                        Email, 
                        SubscribedAt, 
                        Status 
                    FROM NewsletterSubscribers 
                    ORDER BY SubscribedAt DESC";

                Console.WriteLine("📧 Executing query: " + query);

                var result = await _db.ExecuteQueryAsync(query);

                Console.WriteLine($"📧 Query returned {result.Rows.Count} rows");

                var subscribers = new List<NewsletterSubscriber>();

                foreach (DataRow row in result.Rows)
                {
                    try
                    {
                        var subscriber = new NewsletterSubscriber
                        {
                            Id = row["Id"] != DBNull.Value ? Convert.ToInt32(row["Id"]) : 0,
                            Email = row["Email"] != DBNull.Value ? row["Email"].ToString()! : "",
                            SubscribedAt = row["SubscribedAt"] != DBNull.Value ? Convert.ToDateTime(row["SubscribedAt"]) : DateTime.Now,
                            Status = row["Status"] != DBNull.Value ? row["Status"].ToString()! : "active",
                            CreatedAt = row["SubscribedAt"] != DBNull.Value ? Convert.ToDateTime(row["SubscribedAt"]) : DateTime.Now
                        };

                        Console.WriteLine($"📧 Mapped subscriber: {subscriber.Email}, Status: {subscriber.Status}");
                        subscribers.Add(subscriber);
                    }
                    catch (Exception rowEx)
                    {
                        Console.WriteLine($"❌ Error mapping row: {rowEx.Message}");
                    }
                }

                Console.WriteLine($"✅ Successfully returning {subscribers.Count} subscribers");

                return subscribers;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ Error in GetAllSubscribersAsync: {ex.Message}");
                Console.WriteLine($"❌ Stack trace: {ex.StackTrace}");
                throw;
            }
        }

        public async Task<NewsletterSubscriber?> GetSubscriberByIdAsync(int id)
        {
            try
            {
                var query = "SELECT Id, Email, SubscribedAt, Status FROM NewsletterSubscribers WHERE Id = @Id";
                var parameters = new Dictionary<string, object>
                {
                    { "@Id", id }
                };

                var result = await _db.ExecuteQueryAsync(query, parameters);

                if (result.Rows.Count == 0)
                    return null;

                var row = result.Rows[0];
                return new NewsletterSubscriber
                {
                    Id = Convert.ToInt32(row["Id"]),
                    Email = row["Email"].ToString()!,
                    SubscribedAt = row["SubscribedAt"] != DBNull.Value ? Convert.ToDateTime(row["SubscribedAt"]) : DateTime.Now,
                    Status = row["Status"] != DBNull.Value ? row["Status"].ToString()! : "active",
                    CreatedAt = row["SubscribedAt"] != DBNull.Value ? Convert.ToDateTime(row["SubscribedAt"]) : DateTime.Now
                };
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ Error getting subscriber by ID: {ex.Message}");
                throw;
            }
        }

        public async Task<NewsletterSubscriber?> GetSubscriberByEmailAsync(string email)
        {
            try
            {
                var query = "SELECT Id, Email, SubscribedAt, Status FROM NewsletterSubscribers WHERE Email = @Email";
                var parameters = new Dictionary<string, object>
                {
                    { "@Email", email }
                };

                var result = await _db.ExecuteQueryAsync(query, parameters);

                if (result.Rows.Count == 0)
                    return null;

                var row = result.Rows[0];
                return new NewsletterSubscriber
                {
                    Id = Convert.ToInt32(row["Id"]),
                    Email = row["Email"].ToString()!,
                    SubscribedAt = row["SubscribedAt"] != DBNull.Value ? Convert.ToDateTime(row["SubscribedAt"]) : DateTime.Now,
                    Status = row["Status"] != DBNull.Value ? row["Status"].ToString()! : "active",
                    CreatedAt = row["SubscribedAt"] != DBNull.Value ? Convert.ToDateTime(row["SubscribedAt"]) : DateTime.Now
                };
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ Error getting subscriber by email: {ex.Message}");
                throw;
            }
        }

        public async Task<int> SubscribeAsync(string email)
        {
            try
            {
                Console.WriteLine($"📧 Attempting to subscribe: {email}");

                // Check if email already exists
                var existingSubscriber = await GetSubscriberByEmailAsync(email);

                if (existingSubscriber != null)
                {
                    Console.WriteLine($"⚠️ Email already exists: {email}");
                    throw new Exception("Email is already subscribed");
                }

                // Insert new subscriber
                var insertQuery = @"
                    INSERT INTO NewsletterSubscribers (Email, Status, SubscribedAt)
                    VALUES (@Email, 'active', GETDATE());
                    SELECT CAST(SCOPE_IDENTITY() as int);";

                var insertParams = new Dictionary<string, object>
                {
                    { "@Email", email }
                };

                var result = await _db.ExecuteScalarAsync(insertQuery, insertParams);
                int newId = Convert.ToInt32(result);

                Console.WriteLine($"✅ Subscriber added successfully with ID: {newId}");

                return newId;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ Error subscribing email {email}: {ex.Message}");
                throw;
            }
        }

        public async Task<bool> UpdateSubscriberStatusAsync(int id, string status)
        {
            try
            {
                var query = "UPDATE NewsletterSubscribers SET Status = @Status WHERE Id = @Id";
                var parameters = new Dictionary<string, object>
                {
                    { "@Id", id },
                    { "@Status", status }
                };

                var rowsAffected = await _db.ExecuteNonQueryAsync(query, parameters);

                Console.WriteLine($"📧 Updated subscriber {id} status to {status}. Rows affected: {rowsAffected}");

                return rowsAffected > 0;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ Error updating subscriber status: {ex.Message}");
                throw;
            }
        }

        public async Task<bool> DeleteSubscriberAsync(int id)
        {
            try
            {
                Console.WriteLine($"📧 Attempting to delete subscriber ID: {id}");

                var query = "DELETE FROM NewsletterSubscribers WHERE Id = @Id";
                var parameters = new Dictionary<string, object>
                {
                    { "@Id", id }
                };

                var rowsAffected = await _db.ExecuteNonQueryAsync(query, parameters);

                Console.WriteLine($"✅ Deleted subscriber {id}. Rows affected: {rowsAffected}");

                return rowsAffected > 0;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ Error deleting subscriber: {ex.Message}");
                throw;
            }
        }
    }
}