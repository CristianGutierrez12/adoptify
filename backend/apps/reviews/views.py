from rest_framework import viewsets, permissions
from .models import Review
from .serializers import ReviewSerializer

class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.select_related("author","shelter").all()
    serializer_class = ReviewSerializer
    filterset_fields = ["shelter","pet","rating"]
    def get_permissions(self):
        if self.action in ["list","retrieve"]:
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]
    def perform_create(self, serializer):
        serializer.save(author=self.request.user)
