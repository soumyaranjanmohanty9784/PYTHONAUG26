from django.urls import path
from . import views

urlpatterns = [
    path('employee/create',views.create_employee),
    path('employee/get',views.get_employee),
]