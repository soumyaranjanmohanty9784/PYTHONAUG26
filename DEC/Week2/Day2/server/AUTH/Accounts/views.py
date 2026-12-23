from django.shortcuts import render
from django.contrib.auth import authenticate
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.permissions import AllowAny, IsAuthenticated

from .serializers import RegisterSerializer


# REGISTER API
@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):

    ser_res = RegisterSerializer(data=request.data)

    if ser_res.is_valid():

        user = ser_res.save()

        token, _ = Token.objects.get_or_create(user=user)

        return Response({
            "status": True,
            "message": "Register Success",
            "token": token.key,
            "username": user.username
        }, status=status.HTTP_201_CREATED)

    else:
        return Response({
            "status": False,
            "message": "Registration Failed",
            "errors": ser_res.errors
        }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    username = request.data.get("username")
    password = request.data.get("password")
    
    if not username or not password:
        return Response({
            'status':False,
            'message':'Please Provide both username and password'
        })
        
    user = authenticate(username = username, password = password)  
    
    if user is None: 
        return Response({
            'status':False,
            'message':'Invalid username or password'
        })
        
    token, _ = Token.objects.get_or_create(user=user)
    
    return Response({
            'status':True,
            'message':'Login Sucess',
            'token':token.key,
            'username':user.username
        })
    
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):
    print(request.user)
    
    return Response({
        'status':True,
        'message':'Profile get Sucessfully',
        'username':request.user.username,
        'useremail':request.user.email,
    })
    
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout(request):
    request.user.auth_token.delete()
    return Response({
        'status':True,
        'message':'Logout Sucessfully',
    })