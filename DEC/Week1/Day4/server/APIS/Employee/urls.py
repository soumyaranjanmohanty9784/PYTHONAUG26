from django.urls import path
from . import views

urlpatterns = [
    path('employee/create',views.create_employee),
    path('employee/get',views.get_employee),
    path('employee/edit/<int:id>',views.edit_employee),
    path('employee/delete/<int:id>',views.delete_employee)
]