from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/login/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/auth/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("api/auth/", include("apps.users.urls")),
    path("api/shelters/", include("apps.shelters.urls")),
    path("api/pets/", include("apps.pets.urls")),
    path("api/adoptions/", include("apps.adoptions.urls")),
    path("api/vet/", include("apps.vet.urls")),
    path("api/reviews/", include("apps.reviews.urls")),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
