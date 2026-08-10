from rest_framework import serializers
from .models import Category

class CategorySerializer(serializers.ModelSerializer):
    created_by = serializers.PrimaryKeyRelatedField(read_only = True)

    class Meta:
        model = Category
        fields = ["id", "category_name", "created_by"]
        read_only_fields = ["id", "created_by"]