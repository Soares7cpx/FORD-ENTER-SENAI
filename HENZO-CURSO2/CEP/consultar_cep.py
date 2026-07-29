import requests
cep = input("Digite o CEP: ")
url = f"https://viacep.com.br/ws/{cep}/json/"
try:
    resposta = requests.get(url)
    
    dados = resposta.json()
    if "erro" in dados:
        print("CEP não encontrado!")
    else:
        print(f"Rua: {dados['logradouro']}")
        print(f"Bairro: {dados['bairro']}")
except Exception as e:
    print(f"Erro de conexão: {e}")