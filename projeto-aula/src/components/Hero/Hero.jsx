import "./Hero.css"

function Hero () {
    return(
        <section className="hero" id="inicio">
            <div className="hero-conteudo">
                <p className="hero-rotulo">
                    Ofertas especiais
                </p>
                <h1>
                    Encontre o veículo ideal para você!
                </h1>
                <p className="hero-texto">
                    Conheça modelos, compare condições e demonstre interesse em uma oferta.
                </p>
                <a href="#ofertas" className="hero-botao">
                    Ver ofertas
                </a>
            </div>
        </section>
    )
}
export default Hero
