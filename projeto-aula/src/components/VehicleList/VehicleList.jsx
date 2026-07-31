import VehicleCard from "../VehicleCard/VehicleCard";
import "./VehicleList.css"
function VehicleList({veiculos,selecionarVeiculo}){
    return(
        <div className="vehicle-grid">
            {veiculos.map(function(veiculo){
                return(
                    <VehicleCard
                        key={veiculo.id}
                        veiculo={veiculo}
                        selecionarVeiculo={selecionarVeiculo}
                    />
                )
            })}
        </div>
    )
}
export default VehicleList