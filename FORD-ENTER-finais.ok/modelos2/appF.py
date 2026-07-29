from modelos2.funcionario import Funcionario
from modelos2.gerente import Gerente

def __main__():
    funcionario = Funcionario("Henzo", "Desenvolvedor", 8888)
    gerente = Gerente("Yuri", 15000, 2000)

    print(funcionario.exibir_funcs())
    print()

    print(gerente.exibir_funcs())
    print()

    print(funcionario.desligar())
    print(gerente.desligar())
    print()

    print(funcionario.exibir_funcs())
    print()

    print(gerente.exibir_funcs())

if __name__ == "__main__":
    __main__()