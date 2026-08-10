from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from .serializer import GroupSerializer, GroupMemberSerializer
from .models import Group, GroupMembers
from django.db import transaction
from .permissions import IsGroupAdmin, IsGroupMember
from django.shortcuts import get_object_or_404
from rest_framework.response import Response
from rest_framework import status
from activity.services import log_activity
from django.contrib.auth import get_user_model
from balances.services import calculate_net_balance
from decimal import Decimal

class GroupListCreateView(generics.ListCreateAPIView):
    serializer_class = GroupSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Group.objects.filter(membership__user = self.request.user).distinct()

    def perform_create(self, serializer):
        with transaction.atomic():
            group = serializer.save(created_by = self.request.user)
            GroupMembers.objects.create(group=group, user = self.request.user, role="admin")
            log_activity(
                    user=self.request.user,
                    group=group,
                    action_type="group_created",
                    reference_id=group.id,
                    description=f"{self.request.user.get_full_name()} created group '{group.group_name}' ."
                )

class GroupRetieveUpdateDeleteView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Group.objects.all()
    serializer_class = GroupSerializer

    def get_permissions(self):
        if self.request.method in ("PUT", "DELETE", "PATCH"):
            return [IsAuthenticated(), IsGroupAdmin()]
        return [IsAuthenticated(), IsGroupMember()]

    def perform_update(self, serializer):
        group=serializer.save()
        log_activity(
            user=self.request.user,
            action_type="group_update",
            group=group,
            reference_id=group.id,
            description=f"{self.request.user.get_full_name()} updated group."
        )

    def perform_destroy(self, instance):
        log_activity(
            user=self.request.user,
            action_type="group_update",
            group=instance,
            reference_id=instance.id,
            description=f"{self.request.user.get_full_name()} deleted group '{instance.group_name}'."
        )
        instance.delete()
            
class LeaveGroupView(APIView):
    permission_classes = [IsAuthenticated, IsGroupMember]

    def post(self, request, group_id):
        group = get_object_or_404(Group, id=group_id)
        self.check_object_permissions(request, group)

        membership = get_object_or_404(GroupMembers, group=group, user=request.user)
        balance = calculate_net_balance(self.request.user, group)

        if balance != Decimal("0.00"):
            return Response({
                "message": "Settle all the balances before leaving the group"
            }, status=status.HTTP_400_BAD_REQUEST)

        log_activity(
            user=self.request.user,
            action_type="member_left",
            group=group,
            reference_id=group.id,
            description=f"{self.request.user.get_full_name()} left the group."
        )
        membership.delete()
        return Response({"message": "Left group successfully"}, status=status.HTTP_200_OK)


class GroupMemberView(APIView):
    def get_permissions(self):
        if self.request.method == "POST":
            return [IsAuthenticated(), IsGroupAdmin()]
        return [IsAuthenticated(), IsGroupMember()]

    def get(self, request, group_id):
        group = get_object_or_404(Group, id=group_id)
        self.check_object_permissions(request, group)

        member = GroupMembers.objects.filter(group=group)
        serializer = GroupMemberSerializer(member, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request, group_id):
        group = get_object_or_404(Group, id=group_id)
        self.check_object_permissions(request, group)

        user_id = request.data.get("user_id")
        if not user_id:
            return Response({"message": "user_id is required"}, status=status.HTTP_400_BAD_REQUEST)

        if GroupMembers.objects.filter(group=group, user_id=user_id).exists():
            return Response({"message": "User is already a member"}, status=status.HTTP_400_BAD_REQUEST)

        User = get_user_model()
        user = get_object_or_404(User, id=user_id)
        group_mem = GroupMembers.objects.create(group=group, user_id=user_id, role="member")
        log_activity(
                user=self.request.user,
                action_type="member_added",
                group=group,
                reference_id=group_mem.id,
                description=f"{self.request.user.get_full_name()} added {user.get_full_name()} to the group."
            )
        
        return Response({"message": "Member added successfully!"}, status=status.HTTP_201_CREATED)

class RemoveMemberView(APIView):
    permission_classes = [IsAuthenticated, IsGroupAdmin]

    def delete(self, request, group_id, user_id):
        group = get_object_or_404(Group, id=group_id)
        self.check_object_permissions(request,group)

        membership = get_object_or_404(GroupMembers, group=group, user_id=user_id)
        removed_user = membership.user

        balance = calculate_net_balance(removed_user, group)
        
        if balance != Decimal("0.00"):
            return Response({
                "message": "This member still has outstanding balances and cannot be removed."
            }, status=status.HTTP_400_BAD_REQUEST)

        log_activity(
            user=self.request.user,
            action_type="member_removed",
            group=group,
            reference_id=membership.id,
            description=f"{self.request.user.get_full_name()} removed {removed_user.get_full_name()} from the group."
        )

        membership.delete()
        
        return Response({"message": "Member removed successfully"}, status=status.HTTP_200_OK)