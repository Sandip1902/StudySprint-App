from django.urls import path
from . import views

urlpatterns = [
    path('auth/register/', views.register, name='register'),
    path('auth/me/', views.me, name='me'),
    path('subjects/', views.SubjectListCreate.as_view(), name='subject-list'),
    path('subjects/<int:pk>/', views.SubjectDetail.as_view(), name='subject-detail'),
    path('tasks/', views.TaskListCreate.as_view(), name='task-list'),
    path('tasks/<int:pk>/', views.TaskDetail.as_view(), name='task-detail'),
    path('sessions/', views.FocusSessionListCreate.as_view(), name='session-list'),
    path('dashboard/', views.dashboard_stats, name='dashboard'),
]
