from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Subject, Task, FocusSession


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)
    password2 = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password', 'password2']

    def validate(self, data):
        if data['password'] != data['password2']:
            raise serializers.ValidationError("Passwords do not match.")
        return data

    def create(self, validated_data):
        validated_data.pop('password2')
        user = User.objects.create_user(**validated_data)
        return user


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']


class SubjectSerializer(serializers.ModelSerializer):
    task_count = serializers.SerializerMethodField()

    class Meta:
        model = Subject
        fields = ['id', 'name', 'color', 'description', 'task_count', 'created_at', 'updated_at']
        read_only_fields = ['created_at', 'updated_at']

    def get_task_count(self, obj):
        return obj.tasks.count()


class TaskSerializer(serializers.ModelSerializer):
    subject_name = serializers.SerializerMethodField()

    class Meta:
        model = Task
        fields = [
            'id', 'subject', 'subject_name', 'title', 'description',
            'priority', 'due_date', 'is_completed', 'completed_at',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['completed_at', 'created_at', 'updated_at']

    def get_subject_name(self, obj):
        return obj.subject.name if obj.subject else None


class FocusSessionSerializer(serializers.ModelSerializer):
    task_title = serializers.SerializerMethodField()

    class Meta:
        model = FocusSession
        fields = ['id', 'task', 'task_title', 'duration_minutes', 'completed_at']
        read_only_fields = ['completed_at']

    def get_task_title(self, obj):
        return obj.task.title if obj.task else None
