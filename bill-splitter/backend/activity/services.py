from .models import Activity


def log_activity(user, group, action_type, reference_id, description):
    Activity.objects.create(
        user=user, 
        group=group, 
        action_type=action_type, 
        reference_id=reference_id, 
        description=description
    )