from modelos.cachorro import Cachorro


def main():
    cachorro1 = Cachorro("Bidu", "Schnauzer")
    cachorro2 = Cachorro("Rex", "Pastor-alemão")
    cachorro3 = Cachorro("Pantera","Pitbull - Red Nose")
    Cachorro.listar_cachorros()
    
if __name__ == '__main__':
    main()