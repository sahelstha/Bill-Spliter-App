from django.contrib import admin
from .models import CustomUser
from django.contrib.auth.admin import UserAdmin

# Register your models here.

class AdminUser(UserAdmin):
    ordering = ("email",)
    list_display = ('email', 'first_name', 'last_name', 'is_staff')
    search_fields = ('first_name', 'last_name', 'email')
    list_filter = ('is_staff', 'is_superuser')

    fieldsets = (
       ( None, {"fields": ('email', 'password'),}),
       ('Personal Info', {"fields": ('first_name', 'last_name', 'profile_picture'),}),
       ('Permission Info', {"fields": ('is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions'),}),
       ('Important dates', {"fields": ("last_login", "date_joined"),}),
    )

    add_fieldsets = (
        (None, { "classes": ("wide",), "fields": ('email', 'password1', 'password2'),},),
    )

admin.site.register(CustomUser, AdminUser)