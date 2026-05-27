from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Count, Q
from django.db.models.functions import TruncMonth
from .models import AdoptionRequest
from .serializers import AdoptionRequestSerializer
from apps.pets.models import Pet

class AdoptionRequestViewSet(viewsets.ModelViewSet):
    serializer_class = AdoptionRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        u = self.request.user
        qs = AdoptionRequest.objects.select_related("pet","adopter","pet__shelter")
        if u.role == "ADMIN":
            return qs
        if u.role == "SHELTER":
            return qs.filter(pet__shelter__owner=u)
        return qs.filter(adopter=u)

    def perform_create(self, serializer):
        serializer.save(adopter=self.request.user)

    @action(detail=True, methods=["post"])
    def approve(self, request, pk=None):
        ar = self.get_object()
        if request.user.role not in ("SHELTER","ADMIN"):
            return Response({"detail":"No autorizado"}, status=403)
        ar.status = "APPROVED"
        ar.save()
        ar.pet.status = "ADOPTED"
        ar.pet.save()
        AdoptionRequest.objects.filter(pet=ar.pet).exclude(pk=ar.pk).update(status="REJECTED")
        return Response(AdoptionRequestSerializer(ar).data)

    @action(detail=True, methods=["post"])
    def reject(self, request, pk=None):
        ar = self.get_object()
        if request.user.role not in ("SHELTER","ADMIN"):
            return Response({"detail":"No autorizado"}, status=403)
        ar.status = "REJECTED"
        ar.save()
        return Response(AdoptionRequestSerializer(ar).data)

    @action(detail=False, methods=["get"])
    def stats(self, request):
        u = request.user
        pets = Pet.objects.all()
        if u.role == "SHELTER":
            pets = pets.filter(shelter__owner=u)
        by_status = pets.values("status").annotate(n=Count("id"))
        by_month = (pets.annotate(m=TruncMonth("created_at"))
                        .values("m","status").annotate(n=Count("id")).order_by("m"))
        return Response({
            "by_status": list(by_status),
            "by_month": [{"month": x["m"].strftime("%Y-%m") if x["m"] else None,
                          "status": x["status"], "count": x["n"]} for x in by_month],
        })
