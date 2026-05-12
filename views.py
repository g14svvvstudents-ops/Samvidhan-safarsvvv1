from django.shortcuts import render, redirect
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.utils import timezone
from constitution_app.models import UserProfile, GameResult, ContactSubmission, AppUser, GameAnalytics, ContactMessage
import json
import uuid

def home(request):
    return render(request, 'index.html')

def about(request):
    return render(request, 'about.html')

def games(request):
    return render(request, 'games.html')

def contact(request):
    return render(request, 'contact.html')

def constitution_for_citizens(request):
    return render(request, 'constitution_for_citizens.html')

def amendments(request):
    return render(request, 'amendments.html')

def ebooks(request):
    return render(request, 'ebooks.html')

def fundamental_rights(request):
    return render(request, 'FundamentalRights.html')

def fundamental_duties(request):
    return render(request, 'FundamentalDuties.html')

def directive_principles(request):
    return render(request, 'DirectivePrinciples.html')

# API endpoints for form submissions
@csrf_exempt
def submit_contact_form(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            contact = ContactSubmission.objects.create(
                name=data.get('name'),
                email=data.get('email'),
                phone_number=data.get('phone', ''),
                message=data.get('message')
            )
            # Also save to legacy model for backward compatibility
            ContactMessage.objects.create(
                name=data.get('name'),
                email=data.get('email'),
                phone_number=data.get('phone', ''),
                message=data.get('message')
            )
            return JsonResponse({'success': True, 'message': 'Contact form submitted successfully'})
        except Exception as e:
            return JsonResponse({'success': False, 'message': str(e)}, status=400)
    return JsonResponse({'success': False, 'message': 'Invalid request method'}, status=405)

@csrf_exempt
def register_user(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            # Generate unique user ID
            user_id = f"USER_{uuid.uuid4().hex[:8].upper()}"

            user = UserProfile.objects.create(
                name=data.get('name'),
                user_id=user_id,
                email=data.get('email'),
                password=data.get('password', '')  # In production, hash this password
            )

            # Also save to legacy model
            AppUser.objects.create(
                name=data.get('name'),
                email=data.get('email'),
                password=data.get('password', '')
            )

            return JsonResponse({
                'success': True,
                'message': 'User registered successfully',
                'user_id': user_id
            })
        except Exception as e:
            return JsonResponse({'success': False, 'message': str(e)}, status=400)
    return JsonResponse({'success': False, 'message': 'Invalid request method'}, status=405)

@csrf_exempt
def save_game_result(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)

            # Try to find existing user or create anonymous entry
            player = None
            try:
                if data.get('user_id'):
                    player = UserProfile.objects.get(user_id=data.get('user_id'))
                elif data.get('email'):
                    player = UserProfile.objects.get(email=data.get('email'))
            except UserProfile.DoesNotExist:
                pass

            # Create game result
            game_result = GameResult.objects.create(
                player=player,
                player_name=data.get('player_name'),
                game_type=data.get('game_type'),
                score=data.get('score', 0),
                total_questions=data.get('total_questions', 0),
                correct_answers=data.get('correct_answers', 0),
                wrong_answers=data.get('wrong_answers', 0),
                completion_time=data.get('completion_time')
            )

            # Also save to legacy model
            GameAnalytics.objects.create(
                player_name=data.get('player_name'),
                game_type=data.get('game_type'),
                score=data.get('score', 0),
                right_answers=data.get('correct_answers', 0),
                wrong_answers=data.get('wrong_answers', 0)
            )

            return JsonResponse({'success': True, 'message': 'Game result saved successfully'})
        except Exception as e:
            return JsonResponse({'success': False, 'message': str(e)}, status=400)
    return JsonResponse({'success': False, 'message': 'Invalid request method'}, status=405)
