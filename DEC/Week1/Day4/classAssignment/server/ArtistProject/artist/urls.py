from django.urls import path
from . import views

urlpatterns = [
    path('create_artist/', views.create_artist),
    path('get_artist/', views.get_artist),
]