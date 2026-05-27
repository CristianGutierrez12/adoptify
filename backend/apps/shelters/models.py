from django.db import models
from apps.users.models import User

class Shelter(models.Model):
    owner = models.OneToOneField(User, on_delete=models.CASCADE, related_name="shelter")
    name = models.CharField(max_length=150)
    description = models.TextField(blank=True)
    city = models.CharField(max_length=100)
    address = models.CharField(max_length=200, blank=True)
    phone = models.CharField(max_length=30, blank=True)
    email = models.EmailField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
