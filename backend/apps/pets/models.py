from django.db import models
from apps.shelters.models import Shelter

class Pet(models.Model):
    class Species(models.TextChoices):
        DOG = "DOG", "Perro"
        CAT = "CAT", "Gato"
        OTHER = "OTHER", "Otro"
    class Size(models.TextChoices):
        S = "S", "Pequeño"
        M = "M", "Mediano"
        L = "L", "Grande"
    class Status(models.TextChoices):
        AVAILABLE = "AVAILABLE", "Disponible"
        PENDING = "PENDING", "En proceso"
        ADOPTED = "ADOPTED", "Adoptado"

    shelter = models.ForeignKey(Shelter, on_delete=models.CASCADE, related_name="pets")
    name = models.CharField(max_length=100)
    species = models.CharField(max_length=10, choices=Species.choices)
    breed = models.CharField(max_length=100, blank=True)
    age_years = models.PositiveIntegerField(default=0)
    size = models.CharField(max_length=1, choices=Size.choices, default=Size.M)
    description = models.TextField(blank=True)
    photo = models.ImageField(upload_to="pets/", null=True, blank=True)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.AVAILABLE)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.species})"
