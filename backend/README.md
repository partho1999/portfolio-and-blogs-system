# Portfolio Backend

Django REST Framework backend for the portfolio website.

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
```

2. Activate the virtual environment:
```bash
# Windows
.\venv\Scripts\Activate.ps1

# Linux/Mac
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run migrations:
```bash
python manage.py migrate
```

5. Create a superuser (optional):
```bash
python manage.py createsuperuser
```

6. Run the development server:
```bash
python manage.py runserver
```

## API Endpoints

### Profile Pictures

- `GET /api/profile-pictures/` - List all profile pictures
- `POST /api/profile-pictures/` - Create a new profile picture
- `GET /api/profile-pictures/{id}/` - Get a specific profile picture
- `PUT /api/profile-pictures/{id}/` - Update a profile picture
- `DELETE /api/profile-pictures/{id}/` - Delete a profile picture
- `GET /api/profile-pictures/active/` - Get the currently active profile picture
- `POST /api/profile-pictures/{id}/set_active/` - Set a profile picture as active

## Admin Interface

Access the Django admin at `http://localhost:8000/admin/`

Default superuser credentials:
- Username: admin
- Password: (set during creation)

## Features

- Profile picture management with image upload
- Active profile picture selection
- RESTful API with Django REST Framework
- CORS support for frontend integration
- Admin interface for content management 