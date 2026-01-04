using AISolutionsAPI.Models;
using AISolutionsAPI.Data;
using System.Data;

namespace AISolutionsAPI.Services
{
    public class InquiryService
    {
        private readonly DatabaseHelper _db;

        public InquiryService(DatabaseHelper db)
        {
            _db = db;
        }

        public async Task<List<Inquiry>> GetAllInquiriesAsync()
        {
            var query = "SELECT * FROM Inquiries ORDER BY CreatedAt DESC";
            var result = await _db.ExecuteQueryAsync(query);

            var inquiries = new List<Inquiry>();
            foreach (DataRow row in result.Rows)
            {
                inquiries.Add(MapToInquiry(row));
            }
            return inquiries;
        }

        public async Task<Inquiry?> GetInquiryByIdAsync(int id)
        {
            var query = "SELECT * FROM Inquiries WHERE Id = @Id";
            var parameters = new Dictionary<string, object> { { "@Id", id } };
            var result = await _db.ExecuteQueryAsync(query, parameters);

            if (result.Rows.Count == 0) return null;
            return MapToInquiry(result.Rows[0]);
        }

        public async Task<int> CreateInquiryAsync(Inquiry inquiry)
        {
            var query = @"
                INSERT INTO Inquiries (Name, Email, Phone, Company, Country, JobTitle, JobDetails, 
                    InquiryType, PreferredDemoDate, Status)
                VALUES (@Name, @Email, @Phone, @Company, @Country, @JobTitle, @JobDetails, 
                    @InquiryType, @PreferredDemoDate, @Status);
                SELECT CAST(SCOPE_IDENTITY() as int);";

            var parameters = new Dictionary<string, object>
            {
                { "@Name", inquiry.Name },
                { "@Email", inquiry.Email },
                { "@Phone", inquiry.Phone },
                { "@Company", inquiry.Company },
                { "@Country", inquiry.Country },
                { "@JobTitle", inquiry.JobTitle },
                { "@JobDetails", inquiry.JobDetails },
                { "@InquiryType", inquiry.InquiryType },
                { "@PreferredDemoDate", inquiry.PreferredDemoDate ?? (object)DBNull.Value },
                { "@Status", "new" }
            };

            var result = await _db.ExecuteScalarAsync(query, parameters);
            return Convert.ToInt32(result);
        }

        public async Task<bool> UpdateInquiryStatusAsync(int id, string status)
        {
            var query = "UPDATE Inquiries SET Status = @Status, UpdatedAt = GETDATE() WHERE Id = @Id";
            var parameters = new Dictionary<string, object>
            {
                { "@Id", id },
                { "@Status", status }
            };

            var rowsAffected = await _db.ExecuteNonQueryAsync(query, parameters);
            return rowsAffected > 0;
        }

        public async Task<bool> DeleteInquiryAsync(int id)
        {
            var query = "DELETE FROM Inquiries WHERE Id = @Id";
            var parameters = new Dictionary<string, object> { { "@Id", id } };
            var rowsAffected = await _db.ExecuteNonQueryAsync(query, parameters);
            return rowsAffected > 0;
        }

        public async Task<bool> SubmitSatisfactionAsync(int id, int rating, string? feedback)
        {
            var query = @"
                UPDATE Inquiries 
                SET SatisfactionRating = @Rating, 
                    SatisfactionFeedback = @Feedback, 
                    SatisfactionSubmittedAt = GETDATE()
                WHERE Id = @Id";

            var parameters = new Dictionary<string, object>
            {
                { "@Id", id },
                { "@Rating", rating },
                { "@Feedback", feedback ?? (object)DBNull.Value }
            };

            var rowsAffected = await _db.ExecuteNonQueryAsync(query, parameters);
            return rowsAffected > 0;
        }

        private Inquiry MapToInquiry(DataRow row)
        {
            return new Inquiry
            {
                Id = Convert.ToInt32(row["Id"]),
                Name = row["Name"].ToString()!,
                Email = row["Email"].ToString()!,
                Phone = row["Phone"].ToString()!,
                Company = row["Company"].ToString()!,
                Country = row["Country"].ToString()!,
                JobTitle = row["JobTitle"].ToString()!,
                JobDetails = row["JobDetails"].ToString()!,
                InquiryType = row["InquiryType"].ToString()!,
                PreferredDemoDate = row["PreferredDemoDate"] != DBNull.Value ? Convert.ToDateTime(row["PreferredDemoDate"]) : null,
                CreatedAt = Convert.ToDateTime(row["CreatedAt"]),
                UpdatedAt = Convert.ToDateTime(row["UpdatedAt"]),
                Status = row["Status"].ToString()!,
                SatisfactionRating = row["SatisfactionRating"] != DBNull.Value ? Convert.ToInt32(row["SatisfactionRating"]) : null,
                SatisfactionFeedback = row["SatisfactionFeedback"] != DBNull.Value ? row["SatisfactionFeedback"].ToString() : null,
                SatisfactionSubmittedAt = row["SatisfactionSubmittedAt"] != DBNull.Value ? Convert.ToDateTime(row["SatisfactionSubmittedAt"]) : null
            };
        }
    }
}