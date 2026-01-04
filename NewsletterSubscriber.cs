namespace AISolutionsAPI.Models
{
    public class NewsletterSubscriber
    {
        public int Id { get; set; }
        public string Email { get; set; } = string.Empty;
        public string Status { get; set; } = "active";
        public DateTime SubscribedAt { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}