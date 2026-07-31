import "./NavBar.css"

function NavBar(){
    return(
        <>
            <header className="navbar">
                <div className="navbar-logo">
                    Ford Enter
                </div>
                <nav className="navbar-menu">
                    <a href="#">Início</a>
                    <a href="#">Produtos</a>
                    <a href="#">Serviços</a>
                    <a href="#">Contato</a>
                </nav>
                <button className="navbar-button">
                    Entrar
                </button>
            </header>
        </>
    )
}
export default NavBar