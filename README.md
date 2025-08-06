# Portfolio Website

A modern portfolio website built with Next.js frontend and Django REST Framework backend.

## Project Structure

```
portfolio/
├── frontend/          # Next.js frontend application
│   ├── src/          # Source code
│   ├── public/       # Static assets
│   └── package.json  # Frontend dependencies
├── backend/          # Django REST Framework backend
│   ├── api/          # API app
│   ├── portfolio_backend/  # Django project settings
│   └── requirements.txt    # Backend dependencies
└── README.md         # This file
```

## Quick Start

### Frontend (Next.js)

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend (Django)

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create and activate virtual environment:
```bash
python -m venv venv
.\venv\Scripts\Activate.ps1  # Windows
# source venv/bin/activate   # Linux/Mac
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run migrations:
```bash
python manage.py migrate
```

5. Start the development server:
```bash
python manage.py runserver
```

The backend API will be available at `http://localhost:8000`

## Features

### Frontend
- Modern Next.js 13+ with App Router
- Responsive design with Tailwind CSS
- Smooth animations with Framer Motion
- Blog functionality with dynamic routing
- Contact form and interactive elements
- Dark theme with beautiful UI

### Backend
- Django REST Framework API
- Profile picture management
- File upload support
- Admin interface for content management
- CORS support for frontend integration
- SQLite database (can be changed to PostgreSQL/MySQL)

## API Endpoints

### Profile Pictures
- `GET /api/profile-pictures/` - List all profile pictures
- `POST /api/profile-pictures/` - Create a new profile picture
- `GET /api/profile-pictures/{id}/` - Get a specific profile picture
- `PUT /api/profile-pictures/{id}/` - Update a profile picture
- `DELETE /api/profile-pictures/{id}/` - Delete a profile picture
- `GET /api/profile-pictures/active/` - Get the currently active profile picture
- `POST /api/profile-pictures/{id}/set_active/` - Set a profile picture as active

## Development

### Frontend Development
- The frontend uses Next.js with the App Router
- All components are client-side rendered with `'use client'` directive
- Tailwind CSS is configured for styling
- Framer Motion is used for animations

### Backend Development
- Django REST Framework provides the API
- Models are defined in `backend/api/models.py`
- Serializers are in `backend/api/serializers.py`
- Views are in `backend/api/views.py`
- Admin interface is available at `/admin/`

## Deployment

### Frontend
- Can be deployed to Vercel, Netlify, or any static hosting service
- Build command: `npm run build`
- Output directory: `.next`

### Backend
- Can be deployed to Heroku, DigitalOcean, or any Python hosting service
- Requires environment variables for production
- Database can be changed to PostgreSQL or MySQL

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test both frontend and backend
5. Submit a pull request

## License

This project is open source and available under the MIT License. 