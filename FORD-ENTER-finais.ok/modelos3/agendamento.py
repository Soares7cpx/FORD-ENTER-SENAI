from modelos3.usuario import Usuario

class Agendamento(Usuario):

    def __init__(self, nome, email, data):
        super().__init__(nome, email)
        self.data = data

    def acao(self):
        print(f"{self.nome} agendou um horário para {self.data}.")