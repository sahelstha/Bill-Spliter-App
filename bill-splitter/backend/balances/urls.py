from django.urls import path
from .views import GroupBalanceView, SimplifyDebtsView,DashboardView

urlpatterns = [
    path("<int:group_id>/net/", GroupBalanceView.as_view(), name="group_net_view"),
    path("<int:group_id>/simply/", SimplifyDebtsView.as_view(), name="group_simply_view"),
    path("dashboard/", DashboardView.as_view(), name="dashboard_view"),
]
