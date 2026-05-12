from django.db import models

# User/Player Profile Model
class UserProfile(models.Model):
    name = models.CharField(max_length=100)
    user_id = models.CharField(max_length=50, unique=True)  # Custom ID for the user
    password = models.CharField(max_length=255)  # In production, this should be hashed
    email = models.EmailField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    last_login = models.DateTimeField(blank=True, null=True)

    def __str__(self):
        return f"{self.name} ({self.user_id})"

    class Meta:
        app_label = '__main__'

# Game Results Model
class GameResult(models.Model):
    player = models.ForeignKey(UserProfile, on_delete=models.CASCADE, related_name='game_results')
    player_name = models.CharField(max_length=100)  # Store name separately for easy access
    game_type = models.CharField(max_length=50, choices=[
        ('quiz', 'Constitution Quiz'),
        ('spinwheel', 'Spin Wheel Game')
    ])
    score = models.IntegerField(default=0)
    total_questions = models.IntegerField(default=0)
    correct_answers = models.IntegerField(default=0)
    wrong_answers = models.IntegerField(default=0)
    completion_time = models.DurationField(blank=True, null=True)  # Time taken to complete
    played_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.player_name} - {self.game_type} - Score: {self.score}"

    class Meta:
        app_label = '__main__'

# Contact Form Submissions Model
class ContactSubmission(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone_number = models.CharField(max_length=15, blank=True, null=True)
    message = models.TextField()
    submitted_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    def __str__(self):
        return f"Contact from {self.name} - {self.email}"

    class Meta:
        app_label = '__main__'

# Legacy models (keeping for backward compatibility)
class AppUser(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

    class Meta:
        app_label = '__main__'

class GameAnalytics(models.Model):
    player_name = models.CharField(max_length=100)
    game_type = models.CharField(max_length=50, choices=[('Quiz', 'Quiz'), ('SpinWheel', 'Spin Wheel')])
    score = models.IntegerField(default=0)
    right_answers = models.IntegerField(default=0)
    wrong_answers = models.IntegerField(default=0)
    played_on = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.player_name} - {self.score}"

    class Meta:
        app_label = '__main__'

class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone_number = models.CharField(max_length=15)
    message = models.TextField()
    submitted_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Message from {self.name}"

    class Meta:
        app_label = '__main__'
