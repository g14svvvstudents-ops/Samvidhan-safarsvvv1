from django.urls import path
from django.contrib import admin
from django.urls import path, include
import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('games/', views.games, name='games'),
    path('contact/', views.contact, name='contact'),
    path('constitution-for-citizens/', views.constitution_for_citizens, name='constitution_for_citizens'),
    path('amendments/', views.amendments, name='amendments'),
    path('ebooks/', views.ebooks, name='ebooks'),
    path('fundamental-rights/', views.fundamental_rights, name='fundamental_rights'),
    path('fundamental-duties/', views.fundamental_duties, name='fundamental_duties'),
    path('directive-principles/', views.directive_principles, name='directive_principles'),

    # API endpoints
    path('api/contact/', views.submit_contact_form, name='submit_contact_form'),
    path('api/register/', views.register_user, name='register_user'),
    path('api/game-result/', views.save_game_result, name='save_game_result'),
]
