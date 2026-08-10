from rest_framework import permissions
from .models import Group, GroupMembers

class IsGroupMember(permissions.BasePermission):
    def has_permission(self, request, view):
        group_id = request.data.get("group")

        if group_id is None:
            return True

        return GroupMembers.objects.filter(group=group_id, user= request.user).exists()
    
    def has_object_permission(self, request, view, obj):
        if isinstance(obj, Group):
            group = obj
        else:
            group = obj.group

        return GroupMembers.objects.filter(group=group, user=request.user).exists()

class IsGroupAdmin(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if isinstance(obj, Group):
            group = obj
        else:
            group = obj.group

        return GroupMembers.objects.filter(group=group, user=request.user, role="admin").exists()

