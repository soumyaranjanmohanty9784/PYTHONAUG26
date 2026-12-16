from django.shortcuts import render

productsData = [
    {
        "id": 1,
        "name": "Wireless Headphones",
        "price": 2499,
        "category": "Electronics",
        "description": "Experience high-quality sound with comfortable wireless headphones.",
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
        "stock": 15
    },
    {
        "id": 2,
        "name": "Smart Watch",
        "price": 3999,
        "category": "Electronics",
        "description": "Track your fitness activities and stay connected with this smart watch.",
        "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
        "stock": 10
    },
    {
        "id": 3,
        "name": "Running Shoes",
        "price": 1999,
        "category": "Fashion",
        "description": "Lightweight and comfortable running shoes for everyday use.",
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
        "stock": 20
    },
    {
        "id": 4,
        "name": "Backpack",
        "price": 1499,
        "category": "Accessories",
        "description": "A stylish backpack with enough space for your daily essentials.",
        "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
        "stock": 8
    },
    {
        "id": 5,
        "name": "Sunglasses",
        "price": 999,
        "category": "Fashion",
        "description": "Modern sunglasses designed for everyday style and comfort.",
        "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
        "stock": 12
    }
]

# Create your views here.
def home(request):

    return render(request,"home.html")

def about(request):

    return render(request,"about.html")

def contact(request):

    return render(request,"contact.html")

def login(request):

    return render(request,"login.html")

def products(request):

    return render(request,"products.html",{'data': productsData})

def productDetails(request, product_id):
    for product in productsData:
        if product['id'] == product_id:
            return render(request, "productDetails.html", {'product': product})

    return render(request, "home.html")


