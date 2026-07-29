from .item import Item

class Pedido:
    def __init__(self):
        self.itens = []

    def adicionar_item(self, item):
        if isinstance(item, Item):
            self.itens.append(item)
        else:
            raise TypeError("Somente objetos Item podem ser adicionados.")

    def calcular_total(self):
        return sum(item.preco for item in self.itens)

    def listar_itens(self):
        for item in self.itens:
            print(item)