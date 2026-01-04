using Microsoft.AspNetCore.Mvc;
using AISolutionsAPI.Models;
using AISolutionsAPI.Services;
using Microsoft.AspNetCore.Authorization;

namespace AISolutionsAPI.Controllers
{
    [ApiController]
    [Route("api/EventRegistration")]
    public class EventsController : ControllerBase
    {
        private readonly EventService _eventService;
        private readonly ILogger<EventsController> _logger;

        public EventsController(EventService eventService, ILogger<EventsController> logger)
        {
            _eventService = eventService;
            _logger = logger;
        }

        /// <summary>
        /// POST: api/EventRegistration - Register for an event
        /// Public endpoint - No authentication required
        /// </summary>
        [HttpPost]
        [AllowAnonymous]
        public async Task<IActionResult> Register([FromBody] EventRegistrationDto dto)
        {
            try
            {
                _logger.LogInformation("📅 POST /api/EventRegistration - Registration attempt for: {Email}", dto.Email);
                Console.WriteLine($"📅 POST /api/EventRegistration - {dto.Email}");

                // Validate input
                if (string.IsNullOrWhiteSpace(dto.Name) ||
                    string.IsNullOrWhiteSpace(dto.Email) ||
                    string.IsNullOrWhiteSpace(dto.Phone))
                {
                    return BadRequest(new
                    {
                        success = false,
                        message = "Name, Email, and Phone are required fields"
                    });
                }

                if (dto.EventId <= 0)
                {
                    return BadRequest(new
                    {
                        success = false,
                        message = "Valid EventId is required"
                    });
                }

                // Register the user
                var id = await _eventService.RegisterAsync(
                    dto.Name,
                    dto.Email,
                    dto.Phone,
                    dto.EventId,
                    dto.Company,
                    dto.DietaryRequirements
                );

                _logger.LogInformation("✅ Registration successful - ID: {Id}", id);

                return Ok(new
                {
                    success = true,
                    message = "Registration successful",
                    data = new { id }
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "❌ Registration error for {Email}", dto.Email);
                Console.WriteLine($"❌ Error: {ex.Message}");
                Console.WriteLine($"❌ Stack Trace: {ex.StackTrace}");

                return StatusCode(500, new
                {
                    success = false,
                    message = $"Registration failed: {ex.Message}"
                });
            }
        }

        /// <summary>
        /// GET: api/EventRegistration - Get all event registrations
        /// Requires authentication for admin access
        /// </summary>
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                _logger.LogInformation("📅 GET /api/EventRegistration - Fetching all registrations");
                Console.WriteLine("📅 GET /api/EventRegistration");

                var registrations = await _eventService.GetAllRegistrationsAsync();

                _logger.LogInformation("✅ Found {Count} registrations", registrations.Count);
                Console.WriteLine($"✅ Found {registrations.Count} registrations");

                return Ok(new
                {
                    success = true,
                    message = "Registrations retrieved successfully",
                    data = registrations
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "❌ Error fetching registrations");
                Console.WriteLine($"❌ Error: {ex.Message}");
                Console.WriteLine($"❌ Stack: {ex.StackTrace}");

                return StatusCode(500, new
                {
                    success = false,
                    message = $"Failed to retrieve registrations: {ex.Message}",
                    data = new List<EventRegistration>()
                });
            }
        }

        /// <summary>
        /// GET: api/EventRegistration/{id} - Get a specific registration by ID
        /// </summary>
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            try
            {
                _logger.LogInformation("📅 GET /api/EventRegistration/{Id}", id);
                Console.WriteLine($"📅 GET /api/EventRegistration/{id}");

                var registration = await _eventService.GetRegistrationByIdAsync(id);

                if (registration == null)
                {
                    _logger.LogWarning("⚠️ Registration {Id} not found", id);
                    return NotFound(new
                    {
                        success = false,
                        message = $"Registration with ID {id} not found"
                    });
                }

                _logger.LogInformation("✅ Registration {Id} retrieved successfully", id);

                return Ok(new
                {
                    success = true,
                    message = "Registration retrieved successfully",
                    data = registration
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "❌ Error retrieving registration {Id}", id);
                Console.WriteLine($"❌ Error: {ex.Message}");

                return StatusCode(500, new
                {
                    success = false,
                    message = $"Failed to retrieve registration: {ex.Message}"
                });
            }
        }

        /// <summary>
        /// PUT: api/EventRegistration/{id}/status - Update registration status
        /// Requires authentication
        /// </summary>
        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdateStatus(int id, [FromBody] StatusUpdateDto dto)
        {
            try
            {
                _logger.LogInformation("📅 PUT /api/EventRegistration/{Id}/status - New status: {Status}", id, dto.Status);
                Console.WriteLine($"📅 Updating registration {id} to status: {dto.Status}");

                if (string.IsNullOrWhiteSpace(dto.Status))
                {
                    return BadRequest(new
                    {
                        success = false,
                        message = "Status is required"
                    });
                }

                // Validate status value
                var validStatuses = new[] { "registered", "confirmed", "cancelled", "attended" };
                if (!validStatuses.Contains(dto.Status.ToLower()))
                {
                    return BadRequest(new
                    {
                        success = false,
                        message = $"Invalid status. Valid values are: {string.Join(", ", validStatuses)}"
                    });
                }

                var success = await _eventService.UpdateStatusAsync(id, dto.Status);

                if (!success)
                {
                    _logger.LogWarning("⚠️ Registration {Id} not found for status update", id);
                    return NotFound(new
                    {
                        success = false,
                        message = $"Registration with ID {id} not found"
                    });
                }

                _logger.LogInformation("✅ Registration {Id} status updated to {Status}", id, dto.Status);

                return Ok(new
                {
                    success = true,
                    message = "Status updated successfully"
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "❌ Error updating status for registration {Id}", id);
                Console.WriteLine($"❌ Error: {ex.Message}");

                return StatusCode(500, new
                {
                    success = false,
                    message = $"Failed to update status: {ex.Message}"
                });
            }
        }

        /// <summary>
        /// DELETE: api/EventRegistration/{id} - Delete a registration
        /// Requires authentication
        /// </summary>
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                _logger.LogInformation("📅 DELETE /api/EventRegistration/{Id}", id);
                Console.WriteLine($"📅 Deleting registration {id}");

                var success = await _eventService.DeleteRegistrationAsync(id);

                if (!success)
                {
                    _logger.LogWarning("⚠️ Registration {Id} not found for deletion", id);
                    return NotFound(new
                    {
                        success = false,
                        message = $"Registration with ID {id} not found"
                    });
                }

                _logger.LogInformation("✅ Registration {Id} deleted successfully", id);

                return Ok(new
                {
                    success = true,
                    message = "Registration deleted successfully"
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "❌ Error deleting registration {Id}", id);
                Console.WriteLine($"❌ Error: {ex.Message}");

                return StatusCode(500, new
                {
                    success = false,
                    message = $"Failed to delete registration: {ex.Message}"
                });
            }
        }

        /// <summary>
        /// GET: api/EventRegistration/stats - Get registration statistics
        /// Requires authentication
        /// </summary>
        [HttpGet("stats")]
        public async Task<IActionResult> GetStats()
        {
            try
            {
                _logger.LogInformation("📅 GET /api/EventRegistration/stats");
                Console.WriteLine("📅 Getting registration statistics");

                var registrations = await _eventService.GetAllRegistrationsAsync();

                var stats = new
                {
                    total = registrations.Count,
                    registered = registrations.Count(r => r.Status == "registered"),
                    confirmed = registrations.Count(r => r.Status == "confirmed"),
                    cancelled = registrations.Count(r => r.Status == "cancelled"),
                    attended = registrations.Count(r => r.Status == "attended"),
                    byEvent = registrations.GroupBy(r => r.EventId)
                        .Select(g => new { eventId = g.Key, count = g.Count() })
                        .ToList()
                };

                return Ok(new
                {
                    success = true,
                    message = "Statistics retrieved successfully",
                    data = stats
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "❌ Error getting statistics");
                Console.WriteLine($"❌ Error: {ex.Message}");

                return StatusCode(500, new
                {
                    success = false,
                    message = $"Failed to retrieve statistics: {ex.Message}"
                });
            }
        }
    }

    #region DTOs

    /// <summary>
    /// DTO for event registration
    /// </summary>
    public class EventRegistrationDto
    {
        public string Name { get; set; } = "";
        public string Email { get; set; } = "";
        public string Phone { get; set; } = "";
        public int EventId { get; set; }
        public string? Company { get; set; }
        public string? DietaryRequirements { get; set; }
    }

    /// <summary>
    /// DTO for status update
    /// </summary>
    public class StatusUpdateDto
    {
        public string Status { get; set; } = "";
    }

    #endregion
}