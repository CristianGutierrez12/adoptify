from rest_framework import viewsets, permissions
from .models import Shelter
from .serializers import ShelterSerializer

class ShelterViewSet(viewsets.ModelViewSet):
    queryset = Shelter.objects.all().order_by("name")
    serializer_class = ShelterSerializer
    filterset_fields = ["city"]
    search_fields = ["name","city","description"]

    def get_permissions(self):
        if self.action in ["list","retrieve"]:
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
