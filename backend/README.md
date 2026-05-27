# Adoptify - Backend (Django REST)

## Requisitos
- Python 3.10+

## Instalación
```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed
python manage.py runserver
```

API disponible en `http://localhost:8000/api/`.

## Usuarios de prueba (tras `seed`)
- admin / admin123 (ADMIN)
- refugio1 / refugio123 (SHELTER)
- adoptante1 / adoptante123 (ADOPTER)

## Endpoints principales
- `POST /api/auth/login/` → JWT
- `POST /api/auth/register/`
- `GET  /api/auth/me/`
- `GET/POST /api/pets/` (filtros: species, size, status, shelter__city)
- `GET/POST /api/shelters/`
- `GET/POST /api/adoptions/`
- `POST /api/adoptions/{id}/approve/` | `/reject/`
- `GET  /api/adoptions/stats/`
- `GET/POST /api/vet/`
- `GET/POST /api/reviews/`
