from django.db import models


class BirthdayMessage(models.Model):
    title = models.CharField(max_length=200)
    message = models.TextField()

    def __str__(self):
        return self.title


class BackgroundMusic(models.Model):
    title = models.CharField(max_length=200)
    audio = models.FileField(upload_to="music/")

    def __str__(self):
        return self.title


class Memory(models.Model):

    MEDIA_CHOICES = [
        ("image", "Image"),
        ("video", "Video"),
    ]

    title = models.CharField(max_length=200)

    caption = models.TextField(blank=True)

    media_type = models.CharField(
        max_length=10,
        choices=MEDIA_CHOICES,
        default="image"
    )

    file = models.FileField(upload_to="memories/")

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class TimelineEvent(models.Model):

    title = models.CharField(max_length=200)

    description = models.TextField()

    event_date = models.DateField()

    image = models.ImageField(
        upload_to="timeline/",
        blank=True,
        null=True
    )

    def __str__(self):
        return self.titledone
    