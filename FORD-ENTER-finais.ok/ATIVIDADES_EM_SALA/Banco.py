class ContaBancaria:
    def __init__(self, titular, saldo):
        self._titular = titular
        self._saldo = saldo
        self._ativa = True

    def depositar(self, valor):
        if self._ativa and valor > 0:
            self._saldo += valor
        else:
            print("Depósito inválido.")

    def sacar(self, valor):
        if not self._ativa:
            print("Conta inativa.")
        elif valor > self._saldo:
            print("Saldo insuficiente.")
        elif valor <= 0:
            print("Valor inválido.")
        else:
            self._saldo -= valor

    def mostrar_dados(self):
        print(f"Titular: {self._titular}")
        print(f"Saldo: R${self._saldo:.2f}")
        print(f"Conta ativa: {self._ativa}")
#1
conta = ContaBancaria("João", 1000)
conta.mostrar_dados()
print("---------------------")
#2
conta.depositar(500)
conta.sacar(200)
conta.mostrar_dados()
