from fastapi import FastAPI, Query
import requests

app = FastAPI()

@app.get("/api/cachorros") 
def get_cachorros(raca: str | None = Query(default=None)):
    """
        Endpoint Utilizado para teste de api
    """ 
    url = ( 
        "https://gabrssenai.github.io/" 
        "api-alunos/alunos.json" 
    ) 
    response = requests.get(url, timeout=10) 
    if response.status_code != 200: 
        return {"Erro": response.status_code}
    dados_json = response.json()
    if raca is None:
        return {"Dados": dados_json}
    cachorros_da_raca = []
    for cachorro in dados_json:
        if cachorro["Raca"] == raca:
            cachorros_da_raca.append(cachorro)
            return {"Raca": raca,"Cachorros": cachorros_da_raca}