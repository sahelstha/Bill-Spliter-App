from django.db import models
from django.conf import settings
from groups.models import Group

class Activity(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name="activities"
    )

    group = models.ForeignKey(Group, on_delete=models.CASCADE, null=True, related_name="grp_activities")
    action_type = models.CharField(max_length=100)
    reference_id = models.PositiveIntegerField(null=True, blank=True)
    description = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.description
