let listaCompra = [];
let botaoSalvar = document.getElementById("salvar");
let entradaCompras = document.getElementById("entradaCompras")

botaoSalvar.addEventListener("click", acaoSalvar);

function acaoSalvar(){
    let item = entradaCompras.value;
    if(item === ''){
        alert("Digite um item antes.");
        return
    }
    let itensSalvos = localStorage.getItem("listaCompras");
    if(itensSalvos !== null){
        listaCompras = itensSalvos.split(",")
    }
    listaCompras.push(item);
    localStorage.setItem("listaCompras", listaCompras)
    entradaCompras.value = '';

}
