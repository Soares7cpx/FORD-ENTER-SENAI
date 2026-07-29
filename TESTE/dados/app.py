import requests

url = (
"https://gabrssenai.github.io/"
"api-alunos/alunos.json"
)
response = requests.get(url, timeout=10)
if response.status_code == 200:
    print("Requisição realizada com sucesso.")
else:
    print(
        f'Erro na Requisição',
        f'{response.status_code}'
    )
dados_json = response.json()
print(dados_json)
primeiro_cachorro = dados_json[0]
print(primeiro_cachorro["Nome"])
print(primeiro_cachorro["Raca"])
print(primeiro_cachorro["Disponibilidade"])
print(primeiro_cachorro["Description"])
cachorros_disp = []
cachorros_por_raca = []
for cachorro in dados_json:
    if cachorro["Disponibilidade"]:
        status = "Disponivel"
        cachorros_disp.append(cachorro)
    else:
        status = "Indisponivel"

    nome = cachorro["Nome"]
    raca = cachorro["Raca"]
    print(f'{nome} | {raca} | {status}')

    print(cachorros_disp)
    for cachorro in cachorros_disp:
        print(f"{nome} | {raca} | {status}")

qtd_total = len(dados_json)
qtd_disp = len(cachorros_disp)
print(f'{qtd_disp} | {qtd_total}')