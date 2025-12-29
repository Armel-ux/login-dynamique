from django.shortcuts import render
from datetime import datetime


def home(request):
    now = datetime.now()
    context = {
        'heure': now.hour,
        'minute': now.minute,
        'second': now.second,
        'jour': now.day,
        'mois': now.month,
        'annee': now.year,
    }
    

    return render(request, 'app_du_projet/index.html',context)