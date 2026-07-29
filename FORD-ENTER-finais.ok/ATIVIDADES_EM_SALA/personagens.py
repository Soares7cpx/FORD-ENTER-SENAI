class Personagem:
    def __init__(self, nome, vida, ataque, defesa):
        self.nome = nome
        self.vida = vida
        self.ataque = ataque
        self.defesa = defesa

    def atacar(self, alvo):
        if self.vida <= 0:
            print(f"{self.nome} não pode atacar, foi derrotado!")
            return

        dano = self.ataque - alvo.defesa
        if dano < 0:
            dano = 0

        alvo.vida -= dano
        if alvo.vida < 0:
            alvo.vida = 0

        print(f"{self.nome} atacou {alvo.nome} e causou {dano} de dano.")

    def receber_dano(self, valor):
        self.vida -= valor
        if self.vida < 0:
            self.vida = 0

    def curar(self, valor):
        self.vida += valor
        print(f"{self.nome} recuperou {valor} de vida.")

    def exibir_status(self):
        print(f"{self.nome} - Vida: {self.vida}")


# # # # # # Criando personagens
p1 = Personagem("Guerreiro", 3000, 200, 300)
p2 = Personagem("Mago", 2000, 75, 600)
p3 = Personagem("Arqueiro", 1500, 400, 200
                )

# Combate
p1.atacar(p2)
p2.atacar(p1)
p3.atacar(p1)

print("\nStatus dos personagens:")
p1.exibir_status()
p2.exibir_status()
p3.exibir_status()