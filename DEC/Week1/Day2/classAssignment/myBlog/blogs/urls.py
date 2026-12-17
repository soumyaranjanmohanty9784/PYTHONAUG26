from django.urls import path
from . import views

urlpatterns = [
   path('',views.home),
   path('blogs/',views.blogs),
   path('blog/<int:blog_id>/',views.blog_Details),
]
