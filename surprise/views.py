from django.shortcuts import render

from .models import (
    BackgroundMusic,
    BirthdayMessage,
    Memory,
    TimelineEvent,
)


def home(request):
    birthday_message = BirthdayMessage.objects.first()
    background_music = BackgroundMusic.objects.first()

    memories = Memory.objects.all().order_by("-created_at")
    timeline_events = TimelineEvent.objects.all().order_by("event_date")

    context = {
        "birthday_message": birthday_message,
        "background_music": background_music,
        "memories": memories,
        "timeline_events": timeline_events,
    }

    return render(request, "surprise/home.html", context)