class Musica():
    def __init__(self, titulo, autor, duracao):
        self.titulo = ''
        self.autor = ''
        self.duracao = ''
    def __str__(self):
       return f'{self.titulo} | {self.autor} | {self.duracao}' 
class Turne:
    def __init__(self, pais, cidade, numero_shows, valor):
        self.pais = pais
        self.cidade = cidade
        self.numero_shows = numero_shows
        self.valor = valor

    def __str__(self):
        return (
            f" País: {self.pais}\n"
            f" Cidade: {self.cidade}\n"
            f" Número de shows: {self.numero_shows}\n"
            f" Valor: R$ {self.valor:.2f}"
        )


turne1 = Turne("Brasil", "São Paulo", 5, 150000.00)
turne2 = Turne("Argentina", "Buenos Aires", 3, 120000.00)
turne3 = Turne("Chile", "Santiago", 2, 90000.00)

print(turne1)
print()
print(turne2)
print()
print(turne3)