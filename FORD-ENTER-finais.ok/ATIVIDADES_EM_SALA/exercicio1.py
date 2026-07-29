VdC = float(input("Digite o Valor da Conta: "))
porcegorjeta = float(input("Digite a Porcentagem da Gorjeta: "))
VG = float((porcegorjeta/100)*VdC)
VT = float(VG+VdC);
print(f"Valor da gorjeta: {VG}")
print(f"Total a Pagar: {VT}")
