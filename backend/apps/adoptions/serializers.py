from rest_framework import serializers
from .models import AdoptionRequest
from apps.vet.models import VetRecord
from django.utils import timezone

class AdoptionRequestSerializer(serializers.ModelSerializer):
    adopter_username = serializers.CharField(source="adopter.username", read_only=True)
    pet_name = serializers.CharField(source="pet.name", read_only=True)
    shelter_id = serializers.IntegerField(source="pet.shelter_id", read_only=True)

    class Meta:
        model = AdoptionRequest
        fields = "__all__"
        read_only_fields = ("adopter","status","created_at","updated_at")

    def validate(self, attrs):
        pet = attrs.get("pet")
        if pet and VetRecord.objects.filter(pet=pet, next_due__lt=timezone.now().date()).exists():
            raise serializers.ValidationError("La mascota tiene vacunas vencidas y no puede adoptarse aún.")
        if pet and pet.status != "AVAILABLE":
            raise serializers.ValidationError("La mascota no está disponible.")
        return attrs
