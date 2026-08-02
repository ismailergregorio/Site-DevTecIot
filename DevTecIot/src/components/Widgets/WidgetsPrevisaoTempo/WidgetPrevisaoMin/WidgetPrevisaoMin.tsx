import "../css-WidgetPrevisaoMain.css";
import "./css-WidgetPrevisaoMin.css";
import { weatherIcons } from "../../../../utils/iconPrevisaoTempo";
import ConteinerWidgets from "../../ConteinerWidgets/conteinerWidget";
import { useEffect, useState } from "react";
import api from "../../../../Services/Api";
import type { WeatherBasic } from "../../../../types/Types";

export default function WidgetPrevisaoMin() {
  const [latitude, setLatitude] = useState<number>();
  const [longitude, setLongitude] = useState<number>();

  const [weatherData, setWeatherData] = useState<WeatherBasic>();

  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Seu navegador não suporta geolocalização.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
      },
      (error) => {
        console.error(error);
      },
    );
  }, []);

  async function buscarPrevisaoTempo() {
    if (latitude && longitude) {
      try {
        const resposta = await api.get(
          `/weather/basic?lat=${latitude}&lon=${longitude}`,
        );
        setWeatherData(resposta.data);
      } catch (e: any) {
        console.error("Erro ao buscar previsão do tempo:", e);
        alert(
          `Erro ao buscar previsão do tempo. Por favor, tente novamente.${e.response?.data.mensagem} ${e.status}`,
        );
      }
    }
  }

  useEffect(() => {
    buscarPrevisaoTempo();
  }, [latitude, longitude]);
  
  return (
    <ConteinerWidgets titulo="TestePrevisãoMax" id="2" preview={false}>
      <div className="conteiner-min-previsa">
        <div className="previsao-geral-min">
          <div className="previsao-tem">
            <div className="icon-prev">
              <img src={`https://openweathermap.org/img/wn/${weatherData?.icone}@2x.png`} alt="icon-previsao do tempo" />
            </div>
            <div className="valor-prev">
              <span className="prev-temp">{weatherData?.temperatura.toFixed(1)}</span>
              <span className="prev-temp-decription">{weatherData?.descricao}</span>
            </div>
            <div className="valor-max-min">
              <span className="prev-temp-max">Max:{weatherData?.temperaturaMaxima.toFixed(1)}</span>
              <span className="prev-temp-min">Min:{weatherData?.temperaturaMinima.toFixed(1)}</span>
            </div>
          </div>
          <div className="previsao-umi-vent">
            <div className="icon-unid">
              <img src={weatherIcons[35]} alt="icon umidade" />
              <span>{weatherData?.umidade.toFixed(1)}%</span>
            </div>
            <div className="icon-vent">
              <img src={weatherIcons[36]} alt="icon vento" />
              <span>{weatherData?.velocidadeVento.toFixed(1)}km/h</span>
            </div>
          </div>
        </div>
      </div>
    </ConteinerWidgets>
  );
}
