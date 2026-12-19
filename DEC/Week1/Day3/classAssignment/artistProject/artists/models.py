from django.db import models

# Create your models here.
class Artist(models.Model):
    
    artist_name = models.CharField(max_length=100)
    age = models.IntegerField()
    email = models.EmailField()
    phone = models.IntegerField()
    bio = models.CharField(max_length=100)
    experience = models.FloatField()
    hourly_rate = models.DecimalField(max_digits=10, decimal_places=2)
    category = models.CharField(max_length=100)
    is_available = models.BooleanField(default=True)
    joining_date = models.DateField()
    portfolio_url = models.URLField()
    total_projects = models.PositiveIntegerField()
    rating = models.FloatField()


    def __str__(self):

        return self.artist_name