from rest_framework import serializers
from .models import Activity

class ActivitySerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source="user.get_full_name")

    class Meta:
        model=Activity
        fields = ["id", "group", "user_name", "action_type", "reference_id", "description", "created_at"]
        read_only_fields = fields