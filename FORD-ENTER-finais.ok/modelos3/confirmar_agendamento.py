from modelos3.usuario import Usuario

class ConfirmarAgendamento(Usuario):

    def __init__(self, nome, email, codigo):
        super().__init__(nome, email)
        self.codigo = codigo

    def acao(self):
        print(f"{self.nome} confirmou o agendamento usando o código {self.codigo}.")