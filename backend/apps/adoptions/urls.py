from rest_framework.routers import DefaultRouter
from .views import AdoptionRequestViewSet
router = DefaultRouter()
router.register("", AdoptionRequestViewSet, basename="adoptions")
urlpatterns = router.urls
