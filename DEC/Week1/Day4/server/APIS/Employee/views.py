
from django.db.models import Q

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.pagination import LimitOffsetPagination

from .models import Employee
from .serializers import EmployeeSerializer


# =====================================
# CREATE EMPLOYEE
# =====================================
@api_view(['POST'])
def create_employee(request):

    ser = EmployeeSerializer(data=request.data)

    if ser.is_valid():
        ser.save()

        return Response({
            'status': True,
            'message': 'Employee added successfully',
            'data': ser.data
        })

    return Response({
        'status': False,
        'message': 'Employee not added',
        'error': ser.errors
    })


# =====================================
# GET EMPLOYEE + SEARCH + PAGINATION
# =====================================
@api_view(['GET'])
def get_employee(request):

    # FULL DATABASE STATISTICS
    all_employees = Employee.objects.all()

    total_employees = all_employees.count()

    male_count = all_employees.filter(
        gender__iexact="male"
    ).count()

    female_count = all_employees.filter(
        gender__iexact="female"
    ).count()

    other_count = total_employees - male_count - female_count

    # GET ALL EMPLOYEES
    res = Employee.objects.all().order_by('-id')

    # SEARCH BY ID, NAME, CITY AND GENDER
    search = request.query_params.get("search", "").strip()

    if search:

        search_query = (
            Q(name__icontains=search) |
            Q(city__icontains=search) |
            Q(gender__icontains=search)
        )

        # SEARCH BY EMPLOYEE ID
        if search.isdigit():
            search_query |= Q(id=int(search))

        res = res.filter(search_query)

    # FILTER BY GENDER
    gender = request.query_params.get("gender")

    if gender:
        res = res.filter(gender__iexact=gender)

    # PAGINATION
    paginator = LimitOffsetPagination()

    paginator.default_limit = 10
    paginator.max_limit = 100

    employee_paginate = paginator.paginate_queryset(
        res,
        request
    )

    final_res = EmployeeSerializer(
        employee_paginate,
        many=True
    )

    return Response({
        'status': True,
        'message': 'Employee data get successfully',

        'data': final_res.data,

        # FILTERED DATA COUNT FOR PAGINATION
        'total': paginator.count,

        'limit': paginator.get_limit(request),
        'offset': paginator.get_offset(request),

        # FULL DATABASE STATISTICS
        'total_employees': total_employees,
        'male': male_count,
        'female': female_count,
        'other': other_count
    })


# =====================================
# EDIT EMPLOYEE
# =====================================
@api_view(['PUT'])
def edit_employee(request, id):

    try:
        emp = Employee.objects.get(id=id)

    except Employee.DoesNotExist:

        return Response({
            'status': False,
            'message': 'Employee not found'
        }, status=404)

    ser_res = EmployeeSerializer(
        emp,
        data=request.data,
        partial=True
    )

    if ser_res.is_valid():

        ser_res.save()

        return Response({
            'status': True,
            'message': 'Employee updated successfully',
            'data': ser_res.data
        })

    return Response({
        'status': False,
        'message': 'Employee update failed',
        'error': ser_res.errors
    }, status=400)


# =====================================
# DELETE EMPLOYEE
# =====================================
@api_view(['DELETE'])
def delete_employee(request, id):

    try:
        emp = Employee.objects.get(id=id)

    except Employee.DoesNotExist:

        return Response({
            'status': False,
            'message': 'Employee not found'
        }, status=404)

    emp.delete()

    return Response({
        'status': True,
        'message': 'Employee deleted successfully'
    })
