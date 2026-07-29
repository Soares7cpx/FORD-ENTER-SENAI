from modelos.cachorro import Cachorro

class CachorroEmTratamento(Cachorro):
    def __init__(self, nome, raca, veterinario):
        super().__init__(nome, raca)
        self._veterinario = veterinario

    @property
    def veterinario(self):
        return self._veterinario

    def alternar_estado(self):
        print(
            f'O cachorro {self.nome} precisa receber alta do veterinário '
            f'{self._veterinario} antes de ficar disponível.'
        )