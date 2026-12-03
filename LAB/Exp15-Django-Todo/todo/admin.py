from django.contrib import admin
from .models import TodoItem


@admin.register(TodoItem)
class TodoItemAdmin(admin.ModelAdmin):
    list_display = ("title", "priority", "completed", "created_at")
    list_filter = ("completed", "priority")
    search_fields = ("title",)
