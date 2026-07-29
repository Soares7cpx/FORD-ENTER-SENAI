from modelos.avaliacao import Avaliacao

class Cachorro:
    cachorros = []

    def __init__(self, nome, raca):
        self._nome = nome.title()
        self._raca = raca.upper()
        self._disponibilidade = True
        self._avaliacao = []
        Cachorro.cachorros.append(self)

    def __str__(self):
        return f'{self._nome} | {self._raca}'

    # Properties
    @property
    def nome(self):
        return self._nome

    @property
    def raca(self):
        return self._raca

    @property
    def disponibilidade(self):
        return 'Disponível' if self._disponibilidade else 'Indisponível'

    # Métodos de instância
    def alternar_estado(self):
        self._disponibilidade = not self._disponibilidade
        
    def receber_avaliacao(self, cuidador, nota):
        avaliacao = Avaliacao(cuidador, nota)
        self._avaliacao.append(avaliacao)

    # Método de classe
    @property
    def media_avaliacao(self):
        if not self._avaliacao: #verifica se a lista_avaliacoes esta vazia
            return 0
        soma =0
        for avaliacao in self._avaliacao:
            soma += avaliacao._nota
            quantidade = len(self._avaliacao)
            return round(soma / quantidade, 1)
        
    @classmethod
    def listar_cachorros(cls):
        print(f"{'Nome'.ljust(25)} | {'Raça'.ljust(25)} | {'Disponibilidade'}")
        print('-' * 100)
        for cachorro in cls.cachorros:
            print(
                f"{cachorro._nome.ljust(25)} | "
                f"{cachorro._raca.ljust(25)} | "
                f"{cachorro.disponibilidade} | "
                f"{str(cachorro.media_avaliacao)} | "
                f"{cachorro._avaliacao}"
            )