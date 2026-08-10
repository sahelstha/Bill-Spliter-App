from django.core.management.base import BaseCommand 
from categories.models import Category 

PREDEFINED_CATEGORIES = ['Food', 'Travel', 'Rent', 'Utilities', 'Entertainment', 'Shopping', 'Other'] 

# This is a custom Django management command. To predefine the categories i created this management command which runs using manage.py
class Command(BaseCommand): 
    help = 'Seeds predefined expense categories'

    def handle(self, *args, **options): 
        # Looping through own category then create the category using Category obj and get_or_create helps to get the cat if exist then it create tha category and returns (obj, bool)
        for name in PREDEFINED_CATEGORIES:
            obj, created = Category.objects.get_or_create(category_name=name, created_by=None) 
            if created: 
                self.stdout.write(self.style.SUCCESS(f'Created: {name}')) 
            else: 
                self.stdout.write(f'Already exists: {name}')