# Experiment 15: Django To-Do Application

## Objective
Build a database-backed To-Do application using Django's Model-Template-View (MTV) architecture, `ModelForm`, URL routing, Admin panel, and unit tests.

## Files
- `manage.py`, `todo_project/settings.py`, `todo_project/urls.py`
- `todo/models.py`, `todo/forms.py`, `todo/views.py`, `todo/urls.py`, `todo/admin.py`, `todo/tests.py`
- `todo/templates/todo/base.html`, `todo/templates/todo/task_list.html`
- `index.html` — Portal showcase & browser preview

## How to Run
```bash
cd LAB/Exp15-Django-Todo
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py makemigrations todo
python manage.py migrate
python manage.py test
python manage.py runserver 8001
```

## Expected Output
- `python manage.py test` passes `test_create_and_toggle_todo`.
- Server serves interactive CSRF-protected To-Do app at `http://127.0.0.1:8001/`.
