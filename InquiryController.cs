using AISolutionsAPI.Models;
using AISolutionsAPI.Models.DTOs;
using AISolutionsAPI.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AISolutionsAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class InquiryController : ControllerBase
    {
        private readonly InquiryService _inquiryService;

        public InquiryController(InquiryService inquiryService)
        {
            _inquiryService = inquiryService;
        }

        // POST: api/Inquiry - Create new inquiry (NO AUTH REQUIRED)
        [HttpPost]
        public async Task<IActionResult> CreateInquiry([FromBody] Inquiry inquiry)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(new ApiResponse<object>
                    {
                        Success = false,
                        Message = "Invalid inquiry data",
                        Data = null
                    });
                }

                var id = await _inquiryService.CreateInquiryAsync(inquiry);

                return Ok(new ApiResponse<object>
                {
                    Success = true,
                    Message = "Inquiry submitted successfully",
                    Data = new { Id = id }
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new ApiResponse<object>
                {
                    Success = false,
                    Message = $"Internal server error: {ex.Message}",
                    Data = null
                });
            }
        }

        // GET: api/Inquiry - Get all inquiries (NO AUTH REQUIRED)
        [HttpGet]
        public async Task<IActionResult> GetAllInquiries()
        {
            try
            {
                var inquiries = await _inquiryService.GetAllInquiriesAsync();

                return Ok(new ApiResponse<List<Inquiry>>
                {
                    Success = true,
                    Message = "Inquiries retrieved successfully",
                    Data = inquiries
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new ApiResponse<List<Inquiry>>
                {
                    Success = false,
                    Message = $"Internal server error: {ex.Message}",
                    Data = null
                });
            }
        }

        // GET: api/Inquiry/{id} - Get inquiry by ID
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetInquiryById(int id)
        {
            try
            {
                var inquiry = await _inquiryService.GetInquiryByIdAsync(id);

                if (inquiry == null)
                {
                    return NotFound(new ApiResponse<Inquiry>
                    {
                        Success = false,
                        Message = "Inquiry not found",
                        Data = null
                    });
                }

                return Ok(new ApiResponse<Inquiry>
                {
                    Success = true,
                    Message = "Inquiry retrieved successfully",
                    Data = inquiry
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new ApiResponse<Inquiry>
                {
                    Success = false,
                    Message = $"Internal server error: {ex.Message}",
                    Data = null
                });
            }
        }

        // PUT: api/Inquiry/{id}/status - Update inquiry status (NO AUTH FOR ADMIN TESTING)
        [HttpPut("{id:int}/status")]
        public async Task<IActionResult> UpdateStatus(int id, [FromBody] InquiryStatusUpdateDto dto)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(dto.Status))
                {
                    return BadRequest(new ApiResponse<object>
                    {
                        Success = false,
                        Message = "Status is required",
                        Data = null
                    });
                }

                var success = await _inquiryService.UpdateInquiryStatusAsync(id, dto.Status);

                if (!success)
                {
                    return NotFound(new ApiResponse<object>
                    {
                        Success = false,
                        Message = "Inquiry not found",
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
                return StatusCode(500, new ApiResponse<object>
                {
                    Success = false,
                    Message = $"Internal server error: {ex.Message}",
                    Data = null
                });
            }
        }

        // DELETE: api/Inquiry/{id} - Delete inquiry (NO AUTH FOR ADMIN TESTING)
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteInquiry(int id)
        {
            try
            {
                var success = await _inquiryService.DeleteInquiryAsync(id);

                if (!success)
                {
                    return NotFound(new ApiResponse<object>
                    {
                        Success = false,
                        Message = "Inquiry not found",
                        Data = null
                    });
                }

                return Ok(new ApiResponse<object>
                {
                    Success = true,
                    Message = "Inquiry deleted successfully",
                    Data = null
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new ApiResponse<object>
                {
                    Success = false,
                    Message = $"Internal server error: {ex.Message}",
                    Data = null
                });
            }
        }

        // POST: api/Inquiry/{id}/satisfaction - Submit satisfaction rating
        [HttpPost("{id:int}/satisfaction")]
        public async Task<IActionResult> SubmitSatisfaction(int id, [FromBody] SatisfactionDto dto)
        {
            try
            {
                if (dto.Rating < 1 || dto.Rating > 5)
                {
                    return BadRequest(new ApiResponse<object>
                    {
                        Success = false,
                        Message = "Rating must be between 1 and 5",
                        Data = null
                    });
                }

                var success = await _inquiryService.SubmitSatisfactionAsync(id, dto.Rating, dto.Feedback);

                if (!success)
                {
                    return NotFound(new ApiResponse<object>
                    {
                        Success = false,
                        Message = "Inquiry not found",
                        Data = null
                    });
                }

                return Ok(new ApiResponse<object>
                {
                    Success = true,
                    Message = "Satisfaction rating submitted successfully",
                    Data = null
                });
            }
            catch (Exception ex)
            {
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
    public class InquiryStatusUpdateDto
    {
        public string Status { get; set; } = string.Empty;
    }

    public class SatisfactionDto
    {
        public int Rating { get; set; }
        public string Feedback { get; set; } = string.Empty;
    }
}