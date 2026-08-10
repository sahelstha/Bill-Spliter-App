from rest_framework import generics
from .serializers import SettlementSerializer
from groups.permissions import IsGroupMember
from rest_framework.permissions import IsAuthenticated
from .models import Settlement
from activity.services import log_activity

class SettlementCreateListView(generics.ListCreateAPIView):
    serializer_class = SettlementSerializer
    permission_classes = [IsAuthenticated, IsGroupMember]

    def get_queryset(self):
        queryset =  Settlement.objects.filter(group__membership__user = self.request.user)
        group_id = self.request.query_params.get("group")

        if group_id:
            queryset = queryset.filter(group_id = group_id)
           
        return queryset.order_by("-settled_at")

    def perform_create(self, serializer):
        settlement = serializer.save(paid_by = self.request.user)
        log_activity(
            user=self.request.user,
            group=settlement.group,
            action_type="settlement_record",
            reference_id=settlement.id,
            description=f"{self.request.user.get_full_name()} paid to '{settlement.paid_to.get_full_name()}': ${settlement.amount}"
        )