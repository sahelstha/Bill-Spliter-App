from rest_framework import generics
from .serializers import ActivitySerializer
from rest_framework.permissions import IsAuthenticated
from groups.permissions import IsGroupMember
from .models import Activity

class ActivityListView(generics.ListAPIView):
    serializer_class=ActivitySerializer
    permission_classes=[IsAuthenticated, IsGroupMember]

    def get_queryset(self):
        queryset = Activity.objects.filter(group__membership__user=self.request.user)
        group_id = self.request.query_params.get("group")
        if group_id:
            queryset = queryset.filter(group_id=group_id)
         
        return queryset.order_by("-created_at")