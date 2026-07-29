class Cachorro:
    def __init__(self, nome, raca):
        self.nome = nome
        self.raca = raca
        self.disponibilidade = True # Atributo padrão
    def busca(self):
        return f"{self.nome} buscou o brinquedo!"
    def __str__(self):
        return f'{self.nome} | {self.raca}'
# Instanciando objetos com o construtor
caramelo = Cachorro("Farofa", "Sem raça definida")
cinzento = Cachorro("Estopa", "Poodle")
print(f"Nome do Caramelo: {caramelo.nome}, Raça: {caramelo.raca}")
print(f"Nome do cinzento: {cinzento.nome}, Raça: {cinzento.raca}")
print(caramelo.busca())
print(cinzento.busca())

