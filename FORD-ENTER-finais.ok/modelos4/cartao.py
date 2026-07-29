from .forma_pagamento import FormaPagamento

class Cartao(FormaPagamento):
    
    def pagar(self, valor):
        print(f"Pagamento de R${valor:.2f} realizado no Cartão.")