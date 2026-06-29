from django.utils import timezone
from django.db.models import Sum, Count
from django.db.models.functions import TruncDate
from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from datetime import timedelta, date
from .models import Subject, Task, FocusSession
from .serializers import (
    RegisterSerializer, UserSerializer,
    SubjectSerializer, TaskSerializer, FocusSessionSerializer
)


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response(UserSerializer(user).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):
    return Response(UserSerializer(request.user).data)


class SubjectListCreate(generics.ListCreateAPIView):
    serializer_class = SubjectSerializer

    def get_queryset(self):
        return Subject.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class SubjectDetail(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = SubjectSerializer

    def get_queryset(self):
        return Subject.objects.filter(user=self.request.user)


class TaskListCreate(generics.ListCreateAPIView):
    serializer_class = TaskSerializer

    def get_queryset(self):
        qs = Task.objects.filter(user=self.request.user)
        subject = self.request.query_params.get('subject')
        priority = self.request.query_params.get('priority')
        is_completed = self.request.query_params.get('is_completed')
        due_date = self.request.query_params.get('due_date')
        if subject:
            qs = qs.filter(subject_id=subject)
        if priority:
            qs = qs.filter(priority=priority)
        if is_completed is not None:
            qs = qs.filter(is_completed=is_completed.lower() == 'true')
        if due_date:
            qs = qs.filter(due_date=due_date)
        return qs

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class TaskDetail(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = TaskSerializer

    def get_queryset(self):
        return Task.objects.filter(user=self.request.user)

    def perform_update(self, serializer):
        instance = serializer.instance
        is_completed = self.request.data.get('is_completed')
        if is_completed is True and not instance.is_completed:
            serializer.save(completed_at=timezone.now())
        elif is_completed is False:
            serializer.save(completed_at=None)
        else:
            serializer.save()


class FocusSessionListCreate(generics.ListCreateAPIView):
    serializer_class = FocusSessionSerializer

    def get_queryset(self):
        return FocusSession.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard_stats(request):
    user = request.user
    now = timezone.now()
    week_ago = now - timedelta(days=7)
    today = date.today()

    total_focus = FocusSession.objects.filter(user=user).aggregate(
        total=Sum('duration_minutes'))['total'] or 0

    completed_tasks = Task.objects.filter(user=user, is_completed=True).count()

    recent_sessions = FocusSession.objects.filter(user=user).order_by('-completed_at')[:5]
    recent_sessions_data = FocusSessionSerializer(recent_sessions, many=True).data

    daily_progress = FocusSession.objects.filter(
        user=user, completed_at__date=today
    ).aggregate(total=Sum('duration_minutes'))['total'] or 0

    weekly_data = (
        FocusSession.objects.filter(user=user, completed_at__gte=week_ago)
        .annotate(day=TruncDate('completed_at'))
        .values('day')
        .annotate(minutes=Sum('duration_minutes'))
        .order_by('day')
    )
    weekly_chart = [{'date': str(d['day']), 'minutes': d['minutes']} for d in weekly_data]

    return Response({
        'total_focus_minutes': total_focus,
        'completed_tasks': completed_tasks,
        'recent_sessions': recent_sessions_data,
        'daily_progress_minutes': daily_progress,
        'weekly_chart': weekly_chart,
    })
