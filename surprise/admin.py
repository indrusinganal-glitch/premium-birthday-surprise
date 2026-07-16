from django.contrib import admin

from .models import (
    BackgroundMusic,
    BirthdayMessage,
    Memory,
    TimelineEvent,
)


@admin.register(BirthdayMessage)
class BirthdayMessageAdmin(admin.ModelAdmin):
    list_display = ("title",)
    search_fields = ("title", "message")


@admin.register(BackgroundMusic)
class BackgroundMusicAdmin(admin.ModelAdmin):
    list_display = ("title",)
    search_fields = ("title",)


@admin.register(Memory)
class MemoryAdmin(admin.ModelAdmin):
    list_display = ("title", "media_type", "created_at")
    list_filter = ("media_type",)
    search_fields = ("title", "caption")
    ordering = ("-created_at",)


@admin.register(TimelineEvent)
class TimelineEventAdmin(admin.ModelAdmin):
    list_display = ("title", "event_date")
    search_fields = ("title", "description")
    ordering = ("event_date",)