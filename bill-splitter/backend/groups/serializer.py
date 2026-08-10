from rest_framework import serializers
from .models import Group, GroupMembers

class GroupSerializer(serializers.ModelSerializer):
    #here the response should return the user id and not allow user to change it in request
    created_by = serializers.PrimaryKeyRelatedField(read_only=True) 

    class Meta:
        model = Group
        fields = ["id", "group_name", "description", "group_photo", "created_by", "created_at", "updated_at"]
        read_only_fields = ["id", "created_by", "created_at"]

class GroupMemberSerializer(serializers.ModelSerializer):
    user_id = serializers.IntegerField(source='user.id', read_only=True)
    first_name = serializers.CharField(source="user.first_name", read_only=True)
    last_name = serializers.CharField(source="user.last_name", read_only=True)
    email = serializers.EmailField(source="user.email", read_only=True)

    class Meta:
        model = GroupMembers
        fields = ["id", "group", "user_id", "first_name", "last_name", "email", "role", "joined_at"]
        read_only_fields = ["id", "group", "joined_at"]