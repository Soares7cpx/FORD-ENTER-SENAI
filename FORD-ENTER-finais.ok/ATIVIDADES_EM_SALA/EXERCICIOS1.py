class ContaBancaria:
    def __init__(self, titular, saldo):
        self.titular = titular
        self.saldo = saldo
        self._ativo = False
        
    def __str__(self):
        return f"titular: {self.titular} - Saldo: R${self.saldo:.2f}"
    
    def ativar_conta(self):
        self._ativo = True
        
#Teste 2
conta1 = ContaBancaria("Kauã", 500000)
conta2 = ContaBancaria("Arthur", 1000000)

print(conta1)
print(conta2)        

# Teste 3

conta1.ativar_conta()
print(f"A conta está ativa? {conta1._ativo}")

class ContaBancariaPy:
    def __init__(self, titular, saldo):
        self._titular = titular
        self._saldo = saldo
        self._ativo = False
        
    @property
    def titular(self):
        return self._titular
    
    @property
    def saldo(self):
        return self._saldo
    
    @property
    def ativo(self):
        return self._ativo
    
    def ativar_conta(self):
        self._ativo = True
        
conta3 = ContaBancariaPy("Yure", 3000000000000)
print(f"Titular da conta: {conta3.titular} com saldo: {conta3.saldo:.2f}")

class ClienteBanco:
    def __init__(self, nome, idade, endereco, cpf, profissao):
        self.nome = nome
        self.idade = idade
        self.endereco = endereco
        self.cpf = cpf
        self.profissao = profissao
        
    @classmethod
    def criar_conta(cls, titular, saldo_inicial):
        conta = ContaBancariaPy(titular, saldo_inicial)
        return conta
    
    
cliente1 = ClienteBanco("Isabelle", 20, "Avenida Paulista, 4000 a 125", "400.289.223-04", "Eng de software")
print(vars(cliente1))

cliente2 = ClienteBanco.criar_conta("Uelinton",95000000)
print(f"Conta de {cliente2.titular} com saldo inicial R${cliente2.saldo:.2f}")