from modelos2.funcionario import Funcionario

class Gerente(Funcionario):
    def __init__(self, nome, salario, bonus):
        super().__init__(nome, "Gerente", salario)

        self.bonus = bonus
        self.salario = self.salario + bonus

    def desligar(self):
        if self.estado == "Inativo":
            return f'O Gerente {self.nome} já foi de arrasta...'

        self.estado = "Inativo"

        return (
            f'O Gerente {self.nome} foi mandado para rua sem nada.\n'
            'SEUS ACESSOS ADMINISTRATIVOS FORAM REMOVIDOS!'
        )

    def exibir_funcs(self):
        return (
            f'Nome: {self.nome}\n'
            f'Cargo: {self.cargo}\n'
            f'Salário: R$ {self.salario}\n'
            f'Bônus: R$ {self.bonus}\n'
            f'Estado: {self.estado}'
        )