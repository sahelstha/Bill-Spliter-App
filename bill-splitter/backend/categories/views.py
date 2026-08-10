from rest_framework import generics, permissions
from django.db.models import Q
from .models import Category
from .serializer import CategorySerializer
from activity.services import log_activity

class CategoryListCreateView(generics.ListCreateAPIView):
    serializer_class = CategorySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Category.objects.filter(
            Q(created_by__isnull = True) | Q(created_by = self.request.user)
        )

    def perform_create(self, serializer):
        category = serializer.save(created_by = self.request.user)
        log_activity(
                user=self.request.user,
                group=None,
                action_type="category_created",
                reference_id=category.id,
                description=f"{self.request.user.get_full_name()} created new category {category.category_name}"
            )

        