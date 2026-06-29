#!/bin/bash
echo "Starting StudySprint Backend..."
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
