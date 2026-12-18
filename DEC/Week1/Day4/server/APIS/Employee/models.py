from django.db import models


class Employee(models.Model):

    class Gender(models.TextChoices):
        MALE = 'male', 'Male'
        FEMALE = 'female', 'Female'
        OTHER = 'other', 'Other'

    name = models.CharField(max_length=100)
    age = models.IntegerField()
    salary = models.FloatField()
    city = models.CharField(max_length=100)
    gender = models.CharField(
        max_length=10,
        choices=Gender.choices,
    )

    def __str__(self):
        return self.name