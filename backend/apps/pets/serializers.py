from rest_framework import serializers
from .models import Pet
from apps.vet.models import VetRecord
from django.utils import timezone

class PetSerializer(serializers.ModelSerializer):
    shelter_name = serializers.CharField(source="shelter.name", read_only=True)
    shelter_city = serializers.CharField(source="shelter.city", read_only=True)
    has_overdue_vaccines = serializers.SerializerMethodField()

    class Meta:
        model = Pet
        fields = "__all__"
        read_only_fields = ("created_at",)
        extra_kwargs = {"shelter": {"required": False}}

    def get_has_overdue_vaccines(self, obj):
        today = timezone.now().date()
        return VetRecord.objects.filter(pet=obj, next_due__lt=today).exists()
