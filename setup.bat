@echo off
echo Constitution Learning Website - Django Setup
echo ============================================
echo.

echo Step 1: Installing Python dependencies...
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies. Please install Python and pip first.
    pause
    exit /b 1
)

echo.
echo Step 2: Running database migrations...
python manage.py makemigrations
python manage.py migrate
if %errorlevel% neq 0 (
    echo ERROR: Database migration failed.
    pause
    exit /b 1
)

echo.
echo Step 3: Creating superuser for admin access...
echo You will be prompted to create an admin username and password.
python manage.py createsuperuser

echo.
echo Setup complete! Run 'python manage.py runserver' to start the server.
echo Admin panel will be available at: http://127.0.0.1:8000/admin/
echo.
pause