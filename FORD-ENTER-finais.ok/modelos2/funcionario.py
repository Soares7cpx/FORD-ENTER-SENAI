class Funcionario:
    def __init__(self, nome, cargo, salario):
        self.nome = nome
        self.cargo = cargo
        self.salario = salario
        self.estado = "Ativo"

    def desligar(self):
        if self.estado == "Inativo":
            return f'O Funcionário {self.nome} já foi mandado embora.'

        self.estado = "Inativo"
        return f'O Funcionário {self.nome} foi demitido.'

    def exibir_funcs(self):
        return (
            f'Nome: {self.nome}\n'
            f'Cargo: {self.cargo}\n'
            f'Salário: R$ {self.salario}\n'
            f'Estado: {self.estado}'
        )