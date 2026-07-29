from modelos3.agendamento import Agendamento
from modelos3.excluir_agendamento import ExcluirAgendamento
from modelos3.confirmar_agendamento import ConfirmarAgendamento

usuarios = [
Agendamento("João", "joao@email.com", "20/07/2026"),
ExcluirAgendamento("Maria", "maria@email.com", "AG123"),
ConfirmarAgendamento("Carlos", "carlos@email.com", "CONF4")
]
print(usuarios)