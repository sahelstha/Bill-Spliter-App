from django.urls import path
from .views import SettlementCreateListView

urlpatterns = [
    path("", SettlementCreateListView.as_view(), name="settlement-list-create")
]


