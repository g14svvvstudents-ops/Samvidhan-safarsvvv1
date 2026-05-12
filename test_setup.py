#!/usr/bin/env python
"""
Test script to validate Django backend setup
Run this after setting up Django to ensure everything works
"""

import os
import sys
import django

# Add current directory to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Configure Django settings
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'settings')

try:
    django.setup()
    print("✅ Django setup successful")

    # Test imports
    from constitution_app.models import UserProfile, GameResult, ContactSubmission
    print("✅ Models imported successfully")

    from views import submit_contact_form, register_user, save_game_result
    print("✅ Views imported successfully")

    from urls import urlpatterns
    print("✅ URLs imported successfully")

    print("\n🎉 All Django components are working correctly!")
    print("\nNext steps:")
    print("1. Run: python manage.py makemigrations")
    print("2. Run: python manage.py migrate")
    print("3. Run: python manage.py createsuperuser")
    print("4. Run: python manage.py runserver")
    print("5. Visit: http://127.0.0.1:8000/admin/")

except ImportError as e:
    print(f"❌ Import error: {e}")
    print("Make sure Django is installed: pip install -r requirements.txt")
except Exception as e:
    print(f"❌ Error: {e}")
    print("Check your Django setup and try again")