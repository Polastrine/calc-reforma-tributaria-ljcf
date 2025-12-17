from flask import Response
import requests
import pandas as pd
import pdb

class CalculatorService:
    
    def simular(self, request):
        print("Files:", request.files)  # Debug
        print("Form:", request.form)    # Debug
        
        file = request.files.get("file")
        
        if not file:
            return {"error": "CSV não enviado"}, 400   
        
        
        cbs = float(request.form.get("cbs"))
        if not request.form.get("cbs"):
            cbs = requests.get()
            
            
        ibs = float(request.form.get("ibs"))
        if not request.form.get("ibs"):
            ibs = requests.get()
        
        tributo_novo = cbs + ibs
        
        df = pd.read_csv(
            file, 
            encoding='latin-1', 
            sep=';',
            low_memory=False
        )
        pdb.set_trace()
        
        
