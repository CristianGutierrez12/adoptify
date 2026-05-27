from rest_framework.routers import DefaultRouter
from .views import VetRecordViewSet
router = DefaultRouter()
router.register("", VetRecordViewSet, basename="vet")
urlpatterns = router.urls
