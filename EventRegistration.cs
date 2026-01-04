namespace AISolutionsAPI.Models
{
    public class EventRegistration
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public string Email { get; set; } = "";
        public string Phone { get; set; } = "";
        public int EventId { get; set; }
        public string? Company { get; set; }
        public string? DietaryRequirements { get; set; }
        public DateTime RegistrationDate { get; set; }
        public string Status { get; set; } = "registered";

        // Computed properties for frontend compatibility
        public string EventName
        {
            get
            {
                return EventId switch
                {
                    1 => "AI & Machine Learning Summit 2026",
                    2 => "Deep Learning Workshop",
                    3 => "Cloud AI Solutions Webinar",
                    4 => "Natural Language Processing Bootcamp",
                    5 => "Computer Vision Conference",
                    6 => "AI Ethics & Responsible AI",
                    _ => $"Event #{EventId}"
                };
            }
        }

        public string EventDate
        {
            get
            {
                return EventId switch
                {
                    1 => "March 15, 2026",
                    2 => "April 8, 2026",
                    3 => "April 22, 2026",
                    4 => "May 10, 2026",
                    5 => "June 5, 2026",
                    6 => "July 12, 2026",
                    _ => "Date TBD"
                };
            }
        }

        // Alias for frontend compatibility
        public DateTime CreatedAt => RegistrationDate;

        // Optional job title field
        public string? JobTitle { get; set; }
    }
}