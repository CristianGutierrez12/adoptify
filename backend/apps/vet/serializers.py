from rest_framework import serializers
from .models import VetRecord
from django.utils import timezone

class VetRecordSerializer(serializers.ModelSerializer):
    overdue = serializers.SerializerMethodField()
    class Meta:
        model = VetRecord
        fields = "__all__"
    def get_overdue(self, obj):
        return bool(obj.next_due and obj.next_due < timezone.now().date())
