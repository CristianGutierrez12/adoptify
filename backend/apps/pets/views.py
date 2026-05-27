from rest_framework import viewsets, permissions, decorators, response, status
from rest_framework.exceptions import PermissionDenied, ValidationError
from .models import Pet
from .serializers import PetSerializer


class IsShelterOwnerOrReadOnly(permissions.BasePermission):
    """Only the shelter that owns the pet (or an ADMIN) can modify it."""
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        u = request.user
        if not u.is_authenticated:
            return False
        if u.role == "ADMIN":
            return True
        return u.role == "SHELTER" and hasattr(u, "shelter") and obj.shelter_id == u.shelter.id


class PetViewSet(viewsets.ModelViewSet):
    queryset = Pet.objects.select_related("shelter").all().order_by("-created_at")
    serializer_class = PetSerializer
    filterset_fields = ["species","size","status","shelter","shelter__city"]
    search_fields = ["name","breed","description","shelter__city"]

    def get_permissions(self):
        if self.action in ["list","retrieve"]:
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated(), IsShelterOwnerOrReadOnly()]

    def perform_create(self, serializer):
        u = self.request.user
        if u.role == "ADMIN":
            if not serializer.validated_data.get("shelter"):
                raise ValidationError({"shelter": "Requerido para admin."})
            serializer.save()
            return
        if u.role != "SHELTER" or not hasattr(u, "shelter"):
            raise PermissionDenied("Solo refugios pueden crear mascotas.")
        serializer.save(shelter=u.shelter)

    def perform_update(self, serializer):
        u = self.request.user
        # Refugios no pueden reasignar mascotas a otro refugio
        if u.role == "SHELTER":
            serializer.save(shelter=u.shelter)
        else:
            serializer.save()

    @decorators.action(detail=False, methods=["get"], permission_classes=[permissions.IsAuthenticated])
    def mine(self, request):
        """Listar solo las mascotas del refugio autenticado."""
        u = request.user
        if u.role != "SHELTER" or not hasattr(u, "shelter"):
            return response.Response([], status=status.HTTP_200_OK)
        qs = self.get_queryset().filter(shelter=u.shelter)
        return response.Response(self.get_serializer(qs, many=True).data)
