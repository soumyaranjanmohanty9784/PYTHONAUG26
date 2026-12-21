
from django.shortcuts import get_object_or_404
from django.db.models import Q
from decimal import Decimal, InvalidOperation

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from rest_framework.pagination import PageNumberPagination

from .models import Artist
from .serializers import ArtistSerializer


class ArtistPagination(PageNumberPagination):

    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 100


@api_view(['POST'])
def create_artist(request):

    serializer = ArtistSerializer(data=request.data)

    if serializer.is_valid():

        serializer.save()

        return Response({
            'status': True,
            'message': 'Artist created successfully',
            'data': serializer.data
        }, status=status.HTTP_201_CREATED)

    return Response({
        'status': False,
        'message': 'Invalid data',
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def get_artist(request):

    artists = Artist.objects.all()



    search = request.query_params.get('search')

    if search:

        artists = artists.filter(
            Q(artist_name__icontains=search) |
            Q(email__icontains=search) |
            Q(category__icontains=search)
        )



    category = request.query_params.get('category')

    if category:

        artists = artists.filter(
            category__iexact=category
        )



    is_available = request.query_params.get('is_available')

    if is_available is not None:

        if is_available.lower() not in ['true', 'false']:

            return Response({
                'status': False,
                'message': 'is_available must be true or false'
            }, status=status.HTTP_400_BAD_REQUEST)

        available_value = is_available.lower() == 'true'

        artists = artists.filter(
            is_available=available_value
        )



    min_rate = request.query_params.get('min_rate')
    max_rate = request.query_params.get('max_rate')

    try:

        min_value = Decimal(min_rate) if min_rate else None
        max_value = Decimal(max_rate) if max_rate else None

        if (min_value is not None and not min_value.is_finite()) or (
            max_value is not None and not max_value.is_finite()
        ):
            raise InvalidOperation

        if min_value is not None and max_value is not None:

            if min_value > max_value:

                return Response({
                    'status': False,
                    'message': 'Minimum rate cannot be greater than maximum rate'
                }, status=status.HTTP_400_BAD_REQUEST)

        if min_value is not None:

            artists = artists.filter(
                hourly_rate__gte=min_value
            )

        if max_value is not None:

            artists = artists.filter(
                hourly_rate__lte=max_value
            )

    except (InvalidOperation, ValueError):

        return Response({
            'status': False,
            'message': 'Please enter valid salary values'
        }, status=status.HTTP_400_BAD_REQUEST)



    sort_by = request.query_params.get('sort_by', 'artist_name')

    order = request.query_params.get('order', 'asc').lower()

    allowed_fields = [
        'artist_name',
        'hourly_rate',
        'experience',
        'rating'
    ]

    if sort_by not in allowed_fields:

        return Response({
            'status': False,
            'message': 'Invalid sorting field',
            'allowed_fields': allowed_fields
        }, status=status.HTTP_400_BAD_REQUEST)

    if order not in ['asc', 'desc']:

        return Response({
            'status': False,
            'message': 'Order must be asc or desc'
        }, status=status.HTTP_400_BAD_REQUEST)

    if order == 'desc':

        sort_by = '-' + sort_by

    artists = artists.order_by(sort_by)



    paginator = ArtistPagination()

    paginated_artists = paginator.paginate_queryset(
        artists,
        request
    )

    serializer = ArtistSerializer(
        paginated_artists,
        many=True
    )

    return paginator.get_paginated_response(serializer.data)
