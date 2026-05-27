from rest_framework import serializers
from .models import Review

class ReviewSerializer(serializers.ModelSerializer):
    author_username = serializers.CharField(source="author.username", read_only=True)
    class Meta:
        model = Review
        fields = "__all__"
        read_only_fields = ("author","created_at")
    def validate_rating(self, v):
        if v < 1 or v > 5:
            raise serializers.ValidationError("Rating debe estar entre 1 y 5.")
        return v
