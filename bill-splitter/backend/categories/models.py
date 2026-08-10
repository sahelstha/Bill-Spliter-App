from django.db import models
from django.conf import settings

class Category(models.Model):
    category_name = models.CharField(max_length=50)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        null=True, blank=True,
        related_name='category_created'
    )

    class Meta:
        unique_together = ('category_name', 'created_by')

    def __str__(self):
        return self.category_name
