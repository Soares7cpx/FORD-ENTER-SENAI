import "./FilterBar.css"

function FilterBar({categoriaSelecionada, setCategoriaSelecionada}){
    const categorias = [
        "Todos",
        "Picape",
        "SUV",
        "Performance"
    ]
    function definirClasse(categoria){
        if(categoria === categoriaSelecionada){
            return "filtro ativo"
        }
        return "filtro"
    }
    return(
        <div className="filter-bar">
            {categorias.map(function(categoria){
                return(
                    <button
                        key = {categoria}
                        type="button"
                        className={definirClasse(categoria)}
                        onClick={function(){
                            setCategoriaSelecionada(categoria)
                        }}
                    >
                        {categoria}
                    </button>
                )
            }
            )}
        </div>
    )
}
export default FilterBar