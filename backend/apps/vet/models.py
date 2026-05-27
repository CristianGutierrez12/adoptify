from django.db import models
from apps.pets.models import Pet

class VetRecord(models.Model):
    pet = models.ForeignKey(Pet, on_delete=models.CASCADE, related_name="vet_records")
    vaccine = models.CharField(max_length=120)
    applied_on = models.DateField()
    next_due = models.DateField(null=True, blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-applied_on"]
