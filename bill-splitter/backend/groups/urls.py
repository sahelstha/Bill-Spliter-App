from django.urls import path
from .views import GroupListCreateView, GroupRetieveUpdateDeleteView, LeaveGroupView, GroupMemberView, RemoveMemberView

urlpatterns = [
    path("", GroupListCreateView.as_view(), name="group_list_create"),
    path("<int:pk>/", GroupRetieveUpdateDeleteView.as_view(), name="group_RUD"),
    path("<int:group_id>/leave/", LeaveGroupView.as_view(), name="group_leave"),
    path("<int:group_id>/members/", GroupMemberView.as_view(), name="group_member"),
    path("<int:group_id>/member/<int:user_id>/", RemoveMemberView.as_view(), name="group_remove_member"),
]
