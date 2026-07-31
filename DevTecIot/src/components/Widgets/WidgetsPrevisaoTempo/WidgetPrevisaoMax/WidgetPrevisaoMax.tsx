import "./css-WidgetPrevisaoMax.css"
import { weatherIcons } from "../../../../utils/iconPrevisaoTempo";
import ConteinerWidgets from "../../ConteinerWidgets/conteinerWidget";

export default function WidgetPrevisaoMax() {
  return (
    <ConteinerWidgets titulo="TestePrevisãoMax" id="1" preview={false}>
      <div className="conteiner-max-previsa">
        <div className="previsao-geral">
          <div className="previsao-tem">
            <div className="icon-prev">
              <img src={weatherIcons[0]} alt="icon-previsao do tempo" />
            </div>
            <div className="valor-prev">
              <span className="prev-temp">25°C</span>
              <span className="prev-temp-decription">Parcialmente Nublado</span>
            </div>
            <div className="valor-max-min">
              <span className="prev-temp-max">Max:35°C</span>
              <span className="prev-temp-min">Min:21°C</span>
            </div>
          </div>
          <div className="previsao-umi-vent">
            <div className="prev-uni">
              <div className="icon-unid">
                <img src={weatherIcons[1]} alt="icon umidade" />
                <span>70%</span>
              </div>
              <div className="icon-vent">
                <img src={weatherIcons[1]} alt="icon vento" />
                <span>25km/h</span>
              </div>
            </div>
            <div className="prev-vent"></div>
          </div>
        </div>
        <div className="previsao-semanal">
            <h1>não definido</h1>
        </div>
      </div>
    </ConteinerWidgets>
  );
}
