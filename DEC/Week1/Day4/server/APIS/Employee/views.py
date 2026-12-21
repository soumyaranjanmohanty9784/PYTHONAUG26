
from django.shortcuts import render
from django.db.models import Q

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.pagination import LimitOffsetPagination

from .serializers import EmployeeSerializer
from .models import Employee


# CREATE EMPLOYEE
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


# GET EMPLOYEE
@api_view(['GET'])
def get_employee(request):

    res = Employee.objects.all().order_by('-id')

    # SEARCH FILTER
    search = request.query_params.get("search")

    if search:
        res = res.filter(
            Q(name__icontains=search) |
            Q(city__icontains=search)
        )

    # GENDER FILTER
    gender = request.query_params.get("gender")

    if gender:
        res = res.filter(gender__iexact=gender)

    # PAGINATION
    paginator = LimitOffsetPagination()
    paginator.default_limit = 10
    paginator.max_limit = 100

    employee_paginate = paginator.paginate_queryset(
        res, request
    )

    final_res = EmployeeSerializer(
        employee_paginate,
        many=True
    )

    return Response({
        'status': True,
        'message': "Employee data get successfully",
        'data': final_res.data,
        'total': paginator.count,
        'limit': paginator.get_limit(request),
        'offset': paginator.get_offset(request)
    })


@api_view(['PUT'])
def edit_employee(request,id):
    try:
        emp = Employee.objects.get(id = id)
    
    except Employee.DoesNotExist:
        return Response({
            'status':False,
            'message':'Not found'
        })

    ser_res = EmployeeSerializer(
        emp,
        request.data,
        partial=True
    )

    if ser_res.is_valid():
        ser_res.save()

        return Response({
            'status':True,
            'message':"Employee Updated",
            'data':ser_res.data
        })
    return Response({
        'status':False,
        'message':'Employee Updated Failed',
        'data':ser_res.data
    })

@api_view(['DELETE'])
def delete_employee(request,id):
    try:
        emp = Employee.objects.get(id=id)
    except Employee.DoesNotExist:
        return Response({
            'status': False,
            'message':'Employee not found'
        })

    emp.delete()


    return Response({
        'status':True,
        'message':'Employee deleted Sucessfully'
    })