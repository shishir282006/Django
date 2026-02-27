from django.contrib import admin
from django.urls import path , include
from home import views
from .views import upload_csv

urlpatterns = [
    path("", views.index , name ="home"),
    path("about", views.about , name ="about"),
    #path("services", views.services , name ="services"),
    #path("contact", views.contact , name ="contact"),
    path("upload-csv/", upload_csv , name = "upload_csv"),
]
