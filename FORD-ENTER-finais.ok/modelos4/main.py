from modelos4.item import Item
from modelos4.pedido import Pedido
from modelos4.pix import Pix
from modelos4.cartao import Cartao

item1 = Item("Mouse", 120)
item2 = Item("Teclado", 250)
item3 = Item("Monitor", 900)

pedido = Pedido()

pedido.adicionar_item(item1)
pedido.adicionar_item(item2)
pedido.adicionar_item(item3)

print("Itens do Pedido")
pedido.listar_itens()

total = pedido.calcular_total()

print(f"\nTotal: R${total:.2f}\n")

formas_pagamento = [
    Pix(),
    Cartao()
]

for forma in formas_pagamento:
    forma.pagar(total)