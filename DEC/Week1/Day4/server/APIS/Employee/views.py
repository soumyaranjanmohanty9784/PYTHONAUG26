
from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.pagination import LimitOffsetPagination
from .serializers import EmployeeSerializer
from .models import Employee

# Create your views here.

@api_view(['POST'])
def create_employee(request):

    ser = EmployeeSerializer(data=request.data)

    if ser.is_valid():
        ser.save()

        return Response({
            'status': True,
            'message': "Employee added successfully",
            'data': ser.data
        })

    return Response({
        'status': False,
        'message': "Employee not added",
        'error': ser.errors
    })


@api_view(['GET'])
def get_employee(request):

    res = Employee.objects.all()

    # Search filter
    search = request.query_params.get("search")

    if search:
        res = res.filter(name__icontains=search) | res.filter(city__icontains=search)

    # Gender filter
    gender = request.query_params.get("gender")

    if gender:
        res = res.filter(gender__iexact=gender)

    # Pagination
    paginator = LimitOffsetPagination()
    paginator.default_limit = 10
    paginator.max_limit = 100

    employee_paginate = paginator.paginate_queryset(res, request)

    final_res = EmployeeSerializer(employee_paginate, many=True)

    return Response({
        'status': True,
        'message': "Employee data get successfully",
        'data': final_res.data
    })
