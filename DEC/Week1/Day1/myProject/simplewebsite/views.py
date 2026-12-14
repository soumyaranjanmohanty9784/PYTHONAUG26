from django.shortcuts import render
from django.http import HttpResponse,JsonResponse

# Create your views here.
def home(request):
    # return HttpResponse("This is home page")

#  data = {
#     "name": "Soumya"
#     "desc": "My Name"
#  }
#  return JsonResponse(data)

 return render(request,"home.html")

def about(request):
 
 return render(request,"about.html")
