
// Exercício 1

const cores = [];

for (let i = 1; i <= 5; i = i+1){
    let cor = prompt("Digite uma cor: ").toLowerCase();
    cores.push(cor);
}
console.log(cores)

//Exercício 2

let remove = prompt("Escolha uma cor para remover da lista").toLowerCase();
let indice = cores.indexOf(remove);

if (indice !== -1){
    cores.splice(indice,1);
    console.log(`A cor ${remove} foi removida`);
} else{
    console.log("Cor não encontrada");
}

// Exercício 3

for(let i = 0; i < cores.length; i++){
    console.log(`Na posição ${i} temos a cor ${cores[i]}`);
}

// Exercício 4

let novaCor = prompt("Digite uma nova cor: ");
let existe = cores.includes(novaCor);
if(existe){
    console.log("Essa cor já está na lista!");
}else{
    cores.unshift(novaCor);
    console.log("Nova cor adicionada!");
}

console.log(cores);