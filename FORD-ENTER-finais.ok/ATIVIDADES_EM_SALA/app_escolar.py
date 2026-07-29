from abc import ABC, abstractmethod

# ==========================================
# REQUISITOS 1 e 2: Composição (Disciplina e Turma)
# ==========================================
class Disciplina:
    def __init__(self, nome: str, carga_horaria: int):
        self.nome = nome
        self.carga_horaria = carga_horaria

class Turma:
    def __init__(self):

        self.disciplinas = []  # Lista de objetos Disciplina

    def adicionar_disciplina(self, disciplina: Disciplina):
        self.disciplinas.append(disciplina)

    def calcular_carga_total(self):
        return sum(d.carga_horaria for d in self.disciplinas)


# ==========================================
# REQUISITO 3: Classe Abstrata (PessoaEscola)
# ==========================================
class PessoaEscola(ABC):
    @abstractmethod
    def exibir_funcao(self):
        pass


# ==========================================
# REQUISITO 4: Subclasses (Professor e Aluno)
# ==========================================
class Professor(PessoaEscola):
    def __init__(self, especialidade: str):
        self.especialidade = especialidade

    def exibir_funcao(self):
        print(f"Função: Professor | Especialidade: {self.especialidade}")


class Aluno(PessoaEscola):
    def __init__(self, matricula: str):
        self.matricula = matricula

    def exibir_funcao(self):
        print(f"Função: Aluno | Matrícula: {self.matricula}")


# ==========================================
# REQUISITO 5: Polimorfismo e Testes (Execução)
# ==========================================
if __name__ == "__main__":
    print("--- Testando Requisitos 1 e 2 (Turma e Disciplinas) ---")
    minha_turma = Turma()
    minha_turma.adicionar_disciplina(Disciplina("Programação OO", 80))
    minha_turma.adicionar_disciplina(Disciplina("Banco de Dados", 60))
    print(f"Carga Horária Total da Turma: {minha_turma.calcular_carga_total()} horas\n")

    print("--- Testando Requisito 5 (Polimorfismo no Laço) ---")
    # Lista contendo instâncias de Professor e Aluno
    pessoas = [
        Professor("Inteligência Artificial"),
        Aluno("202610142"),
        Professor("Estrutura de Dados"),
        Aluno("202610589")
    ]
    
    # Iteração sobre a lista chamando exibir_funcao() sem 'if' ou 'isinstance()'
    for pessoa in pessoas:
        pessoa.exibir_funcao()

