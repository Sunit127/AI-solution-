using AISolutionsAPI.Models;
using AISolutionsAPI.Models.DTOs;
using AISolutionsAPI.Services;
using Microsoft.AspNetCore.Mvc;

namespace AISolutionsAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NewsletterController : ControllerBase
    {
        private readonly NewsletterService _newsletterService;

        public NewsletterController(NewsletterService newsletterService)
        {
            _newsletterService = newsletterService;
        }

        // POST: api/Newsletter - Subscribe to newsletter (NO AUTH REQUIRED)
        [HttpPost]
        public async Task<IActionResult> Subscribe([FromBody] NewsletterSubscribeDto dto)
        {
            try
            {
                Console.WriteLine($"📧 POST /api/Newsletter - Subscribe request: {dto.Email}");

                if (string.IsNullOrWhiteSpace(dto.Email))
                {
                    return BadRequest(new ApiResponse<object>
                    {
                        Success = false,
                        Message = "Email is required",
                        Data = null
                    });
                }

                var id = await _newsletterService.SubscribeAsync(dto.Email);

                return Ok(new ApiResponse<object>
                {
                    Success = true,
                    Message = "Successfully subscribed to newsletter",
                    Data = new { Id = id }
                });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ Subscribe error: {ex.Message}");

                if (ex.Message.Contains("already subscribed") || ex.Message.Contains("UNIQUE KEY"))
                {
                    return BadRequest(new ApiResponse<object>
                    {
                        Success = false,
                        Message = "This email is already subscribed to our newsletter",
                        Data = null
                    });
                }

                return StatusCode(500, new ApiResponse<object>
                {
                    Success = false,
                    Message = $"Internal server error: {ex.Message}",
                    Data = null
                });
            }
        }

        // GET: api/Newsletter - Get all subscribers
        [HttpGet]
        public async Task<IActionResult> GetAllSubscribers()
        {
            try
            {
                Console.WriteLine("📧 GET /api/Newsletter - Getting all subscribers");

                var subscribers = await _newsletterService.GetAllSubscribersAsync();

                Console.WriteLine($"✅ Returning {subscribers.Count} subscribers");

                return Ok(new ApiResponse<List<NewsletterSubscriber>>
                {
                    Success = true,
                    Message = "Subscribers retrieved successfully",
                    Data = subscribers
                });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ GetAllSubscribers error: {ex.Message}");
                Console.WriteLine($"❌ Stack trace: {ex.StackTrace}");

                return StatusCode(500, new ApiResponse<List<NewsletterSubscriber>>
                {
                    Success = false,
                    Message = $"Internal server error: {ex.Message}",
                    Data = new List<NewsletterSubscriber>()
                });
            }
        }

        // GET: api/Newsletter/{id} - Get subscriber by ID
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetSubscriberById(int id)
        {
            try
            {
                Console.WriteLine($"📧 GET /api/Newsletter/{id}");

                var subscriber = await _newsletterService.GetSubscriberByIdAsync(id);

                if (subscriber == null)
                {
                    return NotFound(new ApiResponse<NewsletterSubscriber>
                    {
                        Success = false,
                        Message = "Subscriber not found",
                        Data = null
                    });
                }

                return Ok(new ApiResponse<NewsletterSubscriber>
                {
                    Success = true,
                    Message = "Subscriber retrieved successfully",
                    Data = subscriber
                });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ GetSubscriberById error: {ex.Message}");

                return StatusCode(500, new ApiResponse<NewsletterSubscriber>
                {
                    Success = false,
                    Message = $"Internal server error: {ex.Message}",
                    Data = null
                });
            }
        }

        // PUT: api/Newsletter/{id}/status - Update subscriber status
        [HttpPut("{id:int}/status")]
        public async Task<IActionResult> UpdateStatus(int id, [FromBody] NewsletterStatusUpdateDto dto)
        {
            try
            {
                Console.WriteLine($"📧 PUT /api/Newsletter/{id}/status - New status: {dto.Status}");

                if (string.IsNullOrWhiteSpace(dto.Status))
                {
                    return BadRequest(new ApiResponse<object>
                    {
                        Success = false,
                        Message = "Status is required",
                        Data = null
                    });
                }

                var success = await _newsletterService.UpdateSubscriberStatusAsync(id, dto.Status);

                if (!success)
                {
                    return NotFound(new ApiResponse<object>
                    {
                        Success = false,
                        Message = "Subscriber not found",
                        Data = null
                    });
                }

                return Ok(new ApiResponse<object>
                {
                    Success = true,
                    Message = "Status updated successfully",
                    Data = null
                });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ UpdateStatus error: {ex.Message}");

                return StatusCode(500, new ApiResponse<object>
                {
                    Success = false,
                    Message = $"Internal server error: {ex.Message}",
                    Data = null
                });
            }
        }

        // DELETE: api/Newsletter/{id} - Delete subscriber
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteSubscriber(int id)
        {
            try
            {
                Console.WriteLine($"📧 DELETE /api/Newsletter/{id}");

                var success = await _newsletterService.DeleteSubscriberAsync(id);

                if (!success)
                {
                    return NotFound(new ApiResponse<object>
                    {
                        Success = false,
                        Message = "Subscriber not found",
                        Data = null
                    });
                }

                return Ok(new ApiResponse<object>
                {
                    Success = true,
                    Message = "Subscriber deleted successfully",
                    Data = null
                });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ DeleteSubscriber error: {ex.Message}");

                return StatusCode(500, new ApiResponse<object>
                {
                    Success = false,
                    Message = $"Internal server error: {ex.Message}",
                    Data = null
                });
            }
        }

        // GET: api/Newsletter/email/{email} - Check if email exists
        [HttpGet("email/{email}")]
        public async Task<IActionResult> CheckEmailExists(string email)
        {
            try
            {
                Console.WriteLine($"📧 GET /api/Newsletter/email/{email}");

                var subscriber = await _newsletterService.GetSubscriberByEmailAsync(email);

                return Ok(new ApiResponse<object>
                {
                    Success = true,
                    Message = subscriber != null ? "Email exists" : "Email not found",
                    Data = new { Exists = subscriber != null }
                });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ CheckEmailExists error: {ex.Message}");

                return StatusCode(500, new ApiResponse<object>
                {
                    Success = false,
                    Message = $"Internal server error: {ex.Message}",
                    Data = null
                });
            }
        }
    }

    // DTOs
    public class NewsletterSubscribeDto
    {
        public string Email { get; set; } = string.Empty;
    }

    public class NewsletterStatusUpdateDto
    {
        public string Status { get; set; } = string.Empty;
    }
}