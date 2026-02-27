from django.shortcuts import render , HttpResponse
from django.http import JsonResponse
from django.core.files.storage import FileSystemStorage
from .models import UploadedCSV
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns 
import io , base64



# Create your views here.
def index(request):
    context = {
        "variable1" : "Tushar bhai",
        "variable2" : "you are great yr"
    }
    return render(request , "index.html" , context)
    #return HttpResponse("this is homepage")

def about(request):
    return render(request , "about.html" )
    #return HttpResponse("this is about page")

#   def services(request):
#       return render(request , "services.html" )
#       #return HttpResponse("this is service page")

#   def contact(request):
#       return render(request , "contact.html" )
#       #return HttpResponse("this is contact page")


# Upload CSV
def upload_csv(request):
    graph = None
    if request.method == "POST" and request.FILES.get("csv_files"):
        csv_files = request.FILES["csv_files"]
        obj = UploadedCSV.objects.create(file=csv_files)

        # Read CSV with Pandas
        df = pd.read_csv(obj.file.path)

        # Example: generate a graph
        plt.figure(figsize=(10,6))
        sns.barplot(x="state", y="age_5_17", data=df)
        plt.xticks(rotation=90)
        plt.title("Children Enrollment (Age 5-17) by State")

        # Convert plot to base64 string
        buffer = io.BytesIO()
        plt.savefig(buffer, format="png")
        buffer.seek(0)
        graph = base64.b64encode(buffer.getvalue()).decode("utf-8")
        buffer.close()

        return render(request, "success.html", {"file": obj, "graph": graph})

    return render(request, "upload.html")
