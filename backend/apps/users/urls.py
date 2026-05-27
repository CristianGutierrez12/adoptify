from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import register, me, UserViewSet

router = DefaultRouter()
router.register("users", UserViewSet, basename="users")

urlpatterns = [
    path("register/", register),
    path("me/", me),
    path("", include(router.urls)),
]
