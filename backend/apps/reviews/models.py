from django.db import models
from apps.users.models import User
from apps.shelters.models import Shelter
from apps.pets.models import Pet

class Review(models.Model):
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name="reviews")
    shelter = models.ForeignKey(Shelter, on_delete=models.CASCADE, related_name="reviews")
    pet = models.ForeignKey(Pet, on_delete=models.SET_NULL, null=True, blank=True)
    rating = models.PositiveSmallIntegerField()
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta:
        ordering = ["-created_at"]
