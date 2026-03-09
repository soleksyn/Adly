using System.Text.Json.Serialization;

namespace Adly.Domain.Entities;

public class SavedAd
{
    public int UserId { get; set; }
    [JsonIgnore]
    public User? User { get; set; }

    public int AdId { get; set; }
    public Ad? Ad { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
