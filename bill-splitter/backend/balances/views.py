from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from groups.permissions import IsGroupMember
from django.shortcuts import get_object_or_404
from groups.models import Group, GroupMembers
from .services import calculate_net_balance, simplify_debts
from rest_framework.response import Response
from rest_framework import status
from decimal import Decimal
from activity.models import Activity
from activity.serializers import ActivitySerializer

class GroupBalanceView(APIView):
    permission_classes = [IsAuthenticated, IsGroupMember]

    def get(self, request, group_id):
        group = get_object_or_404(Group, id=group_id)
        self.check_object_permissions(request, group)

        members = GroupMembers.objects.filter(group=group)

        data = [
            {
                "user_id": member.user.id,
                "first_name": member.user.first_name,
                "last_name": member.user.last_name,
                "balance": calculate_net_balance(member.user, group)
            } for member in members
        ] 

        return Response(data, status=status.HTTP_200_OK)

class SimplifyDebtsView(APIView):
    permission_classes = [IsAuthenticated, IsGroupMember]

    def get(self, request, group_id):
        group = get_object_or_404(Group, id=group_id)
        self.check_object_permissions(request, group)

        transactions = simplify_debts(group)
        data = [
            {
                'from_id': t['from'].id,
                'from_name': t['from'].first_name,
                'to_id': t['to'].id,
                'to_name': t['to'].first_name,
                'amount': t['amount']
            }
            for t in transactions
        ]
        return Response(data, status=status.HTTP_200_OK)

class DashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self,request):
        user = request.user
        memberships = GroupMembers.objects.filter(user=user)
        groups = [m.group for m in memberships]

        you_are_owed = Decimal("0.00")
        you_owe = Decimal("0.00")

        for group in groups:
            balance = calculate_net_balance(user, group)
            if balance > 0:
                you_are_owed += balance
            elif balance < 0:
                you_owe += abs(balance)

        recent_activity = Activity.objects.filter(
            group__membership__user=user
        ).order_by('-created_at')[:3]

        data = {
            "you_are_owed": you_are_owed,
            "you_owe": you_owe,
            "net_balance": you_are_owed - you_owe,
            "total_groups": len(groups),
            "groups": [
                {
                    "id": g.id,
                    "group_name": g.group_name,
                    "description": g.description,
                    "group_photo": g.group_photo.url if g.group_photo else None,
                }
                for g in groups[:3]
            ],
            "recent_activity": ActivitySerializer(recent_activity, many=True).data,
        }

        return Response(data, status=status.HTTP_200_OK)