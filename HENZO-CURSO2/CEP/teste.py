import requests

resposta = requests.get(
    "https://viacep.com.br/ws/01001000/json/"
    )
dados = resposta.json()
print(dados)