import NavBar from "./components/Header/NavBar"
import Hero from "./components/Hero/Hero"
import Footer from "./components/Footer/Footer"
import VehicleList from "./components/VehicleList/VehicleList"
import FilterBar from "./components/FilterBar/FilterBar"
import {useEffect, useState} from "react"
//useState: guarda valores que podem mudar
//useEffect: executa uma ação em um determinado momento
import "./App.css"

function App(){
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos")
  const [veiculos, setVeiculos] = useState([]) //receber a lista do arquivo JSON externo
  const [carregando, setCarregando] = useState(true) //informar se a requisição ainda está acontecendo
  const [erro, setErro] = useState("") //guardar uma mensagem de erro caso necessário
  // const veiculos = [
  //   {
  //     id: 1,
  //     modelo: "Ranger Black",
  //     categoria: "Picape",
  //     ano: 2026,
  //     preco: 249990,
  //     imagem: "public/images/ranger.svg",
  //     descricao: "Picape potente, compacta e preparada para diferentes trajetos."
  //   },
  //   {
  //     id: 2,
  //     modelo: "Territory Titanium",
  //     categoria: "SUV",
  //     ano: 2026,
  //     preco: 249990,
  //     imagem: "public/images/territory.svg",
  //     descricao: "SUV com foco em conforto, tecnologia e espaço interno."
  //   },
  //   {
  //     id: 3,
  //     modelo: "Mustang GT",
  //     categoria: "Performance",
  //     ano: 2026,
  //     preco: 529000,
  //     imagem: "public/images/mustang.svg",
  //     descricao: "Design esportivo e alto desempenho."
  //   }
  // ]

  useEffect(function(){
    async function carregarVeiculos() {
      try{
        const resposta = await fetch("public/veiculos.json")
        if(!resposta.ok){
          throw new Error("Não foi possível carregar");
        }
        const dados = await resposta.json()
        setVeiculos(dados)
      }catch(erroRecebido){
        setErro(erroRecebido.message)
      }finally{
        setCarregando(false)
      }
    }
    carregarVeiculos()
  },[])

  let veiculosFiltrados
  if(categoriaSelecionada === "Todos"){
    veiculosFiltrados = veiculos //envia a lista completa
  }else{
    veiculosFiltrados = veiculos.filter(function(veiculo){
      return veiculo.categoria === categoriaSelecionada
    }) //manter apenas a categoria selecionada
  }

  function selecionarVeiculo(veiculo){
    alert("Veículo selecionado: "+ veiculo.modelo);
  }

  function renderizarCatalogo(){
    if(carregando){
      return(
        <p className="mensegem-status">
          Carregando veículos...
        </p>
      )
    }
    if(erro!==""){
      return(
        <p className="mensagem-status erro">
          {erro}
        </p>
      )
    }
    return(
      <VehicleList
        veiculos={veiculosFiltrados}
        selecionarVeiculo={selecionarVeiculo}      
      />
    )
  }
  return(
    <>
      <NavBar/>
      <main className="conteudo">
        <Hero/>
        <section id="ofertas" className="catalogo">
          <div className="catalogo-cabecalho">
            <p className="rotulo">Catálogo</p>
            <h2>Ofertas em destaque</h2>
            <p>Conheça alguns de nossos veículos disponíveis.</p>
          </div>
          <FilterBar
            categoriaSelecionada={categoriaSelecionada}
            setCategoriaSelecionada={setCategoriaSelecionada}
          />
          {renderizarCatalogo()}
        </section>
      </main>
      <Footer/>
    </>
  )
}
export default App