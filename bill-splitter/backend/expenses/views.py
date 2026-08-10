from rest_framework import generics
from .serializer import ExpenseCreateSerializer
from rest_framework.permissions import IsAuthenticated
from groups.permissions import IsGroupMember
from .models import Expense
from .permissions import IsExpenseEditor
from activity.services import log_activity

class ExpenseListCreateView(generics.ListCreateAPIView):
    serializer_class=ExpenseCreateSerializer
    permission_classes=[IsAuthenticated, IsGroupMember]

    def get_queryset(self):
        queryset = Expense.objects.filter(group__membership__user = self.request.user)

        group_id = self.request.query_params.get("group")
        if group_id:
            queryset = queryset.filter(group_id = group_id)

        return queryset.order_by("-created_at")

    def perform_create(self, serializer):
        expense = serializer.save(created_by= self.request.user)
        log_activity(
            user=self.request.user,
            group=expense.group,
            action_type="expense_created",
            reference_id=expense.id,
            description=f"{self.request.user.get_full_name()} added expense '{expense.description}': ${expense.amount}"
        )

class ExpenseDetailView(generics.RetrieveUpdateAPIView):
    queryset=Expense.objects.all()
    serializer_class=ExpenseCreateSerializer
    permission_classes=[IsAuthenticated, IsGroupMember, IsExpenseEditor]
