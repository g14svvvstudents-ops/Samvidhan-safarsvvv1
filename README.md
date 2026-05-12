# Constitution Learning Website - Django Backend Setup

This project combines a static HTML/CSS/JavaScript frontend with a Django backend for data management.

## �️ Prerequisites

### Install Python
1. Download Python from https://python.org
2. Install Python 3.8 or higher
3. Make sure to check "Add Python to PATH" during installation

### Install Django and Dependencies
```bash
pip install -r requirements.txt
```

## 🚀 Quick Start

### 1. Run Database Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

### 2. Create Superuser (Admin Access)
```bash
python manage.py createsuperuser
```

### 3. Run Development Server
```bash
python manage.py runserver
```

The Django admin panel will be available at: http://127.0.0.1:8000/admin/

## 📊 Database Models

- **UserProfile**: Stores user information and login details
- **GameResult**: Records game scores and performance data
- **ContactSubmission**: Stores contact form submissions
- **AppUser**: Legacy user model (backward compatibility)

## 🔗 API Endpoints

- `POST /api/contact/` - Submit contact form
- `POST /api/register/` - Register new user
- `POST /api/game-result/` - Save game results

## 🎮 Frontend Integration

The static HTML files are designed to work with the Django backend APIs. Key integration points:

- Contact form submits to `/api/contact/`
- Game setup saves player data to `/api/game-result/`
- User registration through sign-in popup

## 📁 Project Structure

```
constitution_project/
├── manage.py              # Django management script
├── settings.py            # Django settings
├── urls.py                # Main URL configuration
├── models.py              # Database models
├── views.py               # API views
├── admin.py               # Admin panel configuration
├── requirements.txt       # Python dependencies
├── static/                # Static files (CSS, JS, images)
├── templates/             # HTML templates
└── [HTML files]           # Static frontend pages
```

## 🔧 Development Notes

- The project uses SQLite for development (configured in settings.py)
- CORS is enabled for API access from static files
- CSRF protection is enabled for security
- Admin panel provides full CRUD access to all data

## 📈 Viewing Data

1. Access Django admin at http://127.0.0.1:8000/admin/
2. Log in with your superuser credentials
3. View and manage:
   - User Profiles
   - Game Results
   - Contact Submissions

## 🛠️ Troubleshooting

- If migrations fail, delete `db.sqlite3` and run migrations again
- For API issues, check browser console for CORS or CSRF errors
- Static files are served from the root directory for development