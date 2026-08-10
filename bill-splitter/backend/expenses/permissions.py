from rest_framework import permissions

class IsExpenseEditor(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True

        # The only payer or the creator of particular expense can have this access to edit
        return obj.created_by_id == request.user.id or obj.paid_by_id == request.user.id