from rest_framework import serializers
from .models import Shelter

class ShelterSerializer(serializers.ModelSerializer):
    owner_username = serializers.CharField(source="owner.username", read_only=True)
    class Meta:
        model = Shelter
        fields = "__all__"
        read_only_fields = ("owner","created_at")
