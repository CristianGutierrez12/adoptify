from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    class Role(models.TextChoices):
        ADMIN = "ADMIN", "Administrador"
        SHELTER = "SHELTER", "Refugio"
        ADOPTER = "ADOPTER", "Adoptante"
    role = models.CharField(max_length=10, choices=Role.choices, default=Role.ADOPTER)
    phone = models.CharField(max_length=30, blank=True)
    city = models.CharField(max_length=100, blank=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.username} ({self.role})"
