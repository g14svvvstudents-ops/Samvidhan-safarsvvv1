from django.contrib import admin
from constitution_app.models import (
    UserProfile, GameResult, ContactSubmission, AppUser, GameAnalytics, ContactMessage
)

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ('name', 'user_id', 'email', 'created_at', 'last_login')
    search_fields = ('name', 'user_id', 'email')
    list_filter = ('created_at',)

@admin.register(GameResult)
class GameResultAdmin(admin.ModelAdmin):
    list_display = ('player_name', 'game_type', 'score', 'correct_answers', 'wrong_answers', 'played_at')
    search_fields = ('player_name',)
    list_filter = ('game_type', 'played_at')

@admin.register(ContactSubmission)
class ContactSubmissionAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'phone_number', 'message', 'submitted_at', 'is_read')
    search_fields = ('name', 'email', 'message')
    list_filter = ('submitted_at', 'is_read')

@admin.register(AppUser)
class AppUserAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'created_at')
    search_fields = ('name', 'email')
    list_filter = ('created_at',)

@admin.register(GameAnalytics)
class GameAnalyticsAdmin(admin.ModelAdmin):
    list_display = ('player_name', 'game_type', 'score', 'right_answers', 'wrong_answers', 'played_on')
    search_fields = ('player_name',)
    list_filter = ('game_type', 'played_on')

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'phone_number', 'message', 'submitted_at')
    search_fields = ('name', 'email', 'message')
    list_filter = ('submitted_at',)