from django.db import models


class Artist(models.Model):

    artist_name = models.CharField(max_length=100)

    age = models.IntegerField()

    email = models.EmailField(unique=True)

    phone = models.CharField(max_length=15)

    bio = models.TextField()

    experience = models.IntegerField()

    hourly_rate = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    category = models.CharField(max_length=100)

    is_available = models.BooleanField(default=True)

    joining_date = models.DateField()

    portfolio_url = models.URLField(blank=True, null=True)

    total_projects = models.IntegerField(default=0)

    rating = models.DecimalField(
        max_digits=3,
        decimal_places=2,
        default=0.00
    )


    def __str__(self):
        return self.artist_name
