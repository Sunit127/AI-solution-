namespace AISolutionsAPI.Models
{
    public class Inquiry
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public string Company { get; set; } = string.Empty;
        public string Country { get; set; } = string.Empty;
        public string JobTitle { get; set; } = string.Empty;
        public string JobDetails { get; set; } = string.Empty;
        public string InquiryType { get; set; } = "general";
        public DateTime? PreferredDemoDate { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.Now;
        public DateTime UpdatedAt { get; set; } = DateTime.Now;
        public string Status { get; set; } = "new";
        public int? SatisfactionRating { get; set; }
        public string? SatisfactionFeedback { get; set; }
        public DateTime? SatisfactionSubmittedAt { get; set; }
    }
}