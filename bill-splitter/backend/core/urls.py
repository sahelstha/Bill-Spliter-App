from django.contrib import admin
from django.urls import path, include
from django.conf.urls.static import static
from django.conf import settings

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/user/', include("users.urls")),
    path('api/groups/', include("groups.urls")),
    path('api/categories/', include("categories.urls")),
    path('api/expenses/', include("expenses.urls")),
    path('api/settlement/', include("settlement.urls")),
    path('api/balances/', include("balances.urls")),
    path('api/activity/', include("activity.urls")),
    path("api/password_reset/", include("django_rest_passwordreset.urls", namespace="password_reset")),
]+ static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
