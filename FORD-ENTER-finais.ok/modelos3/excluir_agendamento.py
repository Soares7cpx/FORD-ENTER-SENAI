from modelos3.usuario import Usuario

class ExcluirAgendamento(Usuario):

    def __init__(self, nome, email, protocolo):
        super().__init__(nome, email)
        self.protocolo = protocolo

    def acao(self):
        print(f"{self.nome} excluiu o agendamento {self.protocolo}.")