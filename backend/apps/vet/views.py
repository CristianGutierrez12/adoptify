from rest_framework import viewsets, permissions
from .models import VetRecord
from .serializers import VetRecordSerializer

class VetRecordViewSet(viewsets.ModelViewSet):
    queryset = VetRecord.objects.all()
    serializer_class = VetRecordSerializer
    filterset_fields = ["pet"]
    def get_permissions(self):
        if self.action in ["list","retrieve"]:
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]
