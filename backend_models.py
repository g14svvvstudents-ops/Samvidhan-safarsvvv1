# Django models for Let's Learn Constitution in Simpler Manner
from django.db import models

class AppUser(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=255)  # Store hashed passwords in production
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class GameAnalytics(models.Model):
    GAME_TYPE_CHOICES = [
        ('Quiz', 'Quiz'),
        ('SpinWheel', 'Spin Wheel')
    ]

    player_name = models.CharField(max_length=100)
    game_type = models.CharField(max_length=50, choices=GAME_TYPE_CHOICES)
    score = models.IntegerField(default=0)
    right_answers = models.IntegerField(default=0)
    wrong_answers = models.IntegerField(default=0)
    played_on = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.player_name} - {self.score}"

class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone_number = models.CharField(max_length=15)
    message = models.TextField()
    submitted_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Message from {self.name}"
