from django.db import models
from django.utils import timezone


class ProfilePicture(models.Model):
    """Model for storing profile pictures with metadata"""
    
    title = models.CharField(max_length=200, blank=True, null=True)
    description = models.TextField(blank=True, null=True)
    image = models.ImageField(upload_to='profile_pictures/', blank=True, null=True)
    is_active = models.BooleanField(default=False)
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Profile Picture"
        verbose_name_plural = "Profile Pictures"
        ordering = ['-created_at']
    
    def __str__(self):
        return self.title or f"Profile Picture {self.id}"
    
    @property
    def image_url(self):
        """Return the URL of the image if it exists"""
        if self.image and hasattr(self.image, 'url'):
            return self.image.url
        return None


class Experience(models.Model):
    company = models.CharField(max_length=255)
    position = models.CharField(max_length=255)
    duration = models.CharField(max_length=100)
    location = models.CharField(max_length=255)
    description = models.TextField()

    # Store lists of strings using JSONField
    achievements = models.JSONField()
    technologies = models.JSONField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.company} - {self.position}"
    
class Education(models.Model):
    degree = models.CharField(max_length=255)
    institution = models.CharField(max_length=255)
    duration = models.CharField(max_length=100)
    location = models.CharField(max_length=255)
    description = models.TextField()

    achievements = models.JSONField()
    courses = models.JSONField()
    category = models.CharField(max_length=50)  # e.g., "graduate", "undergraduate", "school"

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']  # newest first

    def __str__(self):
        return f"{self.degree} at {self.institution}"