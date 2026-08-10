from django.core.mail import send_mail
from django.conf import settings
from django.dispatch import receiver
from django_rest_passwordreset.signals import reset_password_token_created

@receiver(reset_password_token_created)
def password_reset_token_created(reset_password_token, *args, **kwargs):
    reset_link = f"{settings.FRONTEND_URL}/reset-password/{reset_password_token.key}"

    send_mail(
        subject="Reset your password",
        message=(
            f"Hi {reset_password_token.user.email},\n\n"
            f"Click the link below to reset your password:\n{reset_link}\n\n"
            f"This link expires in 24 hours. If you didn't request this, ignore this email."
        ),
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[reset_password_token.user.email],
        fail_silently=False,
    )