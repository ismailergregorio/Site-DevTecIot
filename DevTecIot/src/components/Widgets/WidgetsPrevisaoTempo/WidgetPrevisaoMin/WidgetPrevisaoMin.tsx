import "../css-WidgetPrevisaoMain.css";
import "./css-WidgetPrevisaoMin.css";
import { weatherIcons } from "../../../../utils/iconPrevisaoTempo";
import ConteinerWidgets from "../../ConteinerWidgets/conteinerWidget";
import { useEffect, useState } from "react";
import api from "../../../../Services/Api";
import type { WeatherBasic } from "../../../../types/Types";
import { getWeatherIcon } from "../../../../Services/getIcomPrevisao";

export default function WidgetPrevisaoMin() {
  const [loading, setLoading] = useState(true);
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
        console.log("Previsão do tempo:", resposta.data);
      } catch (e: any) {
        console.error("Erro ao buscar previsão do tempo:", e);
        alert(
          `Erro ao buscar previsão do tempo. Por favor, tente novamente.${e.response?.data.mensagem} ${e.status}`,
        );
      } finally {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    buscarPrevisaoTempo();
  }, [latitude, longitude]);

  return (
    <ConteinerWidgets titulo="TestePrevisãoMax" id="2" preview={false}>
      <div className="conteiner-min-previsa">
        {loading ? (
          <div className="weather-loading">
            <div className="weather-loading-icon"></div>

            <div className="weather-loading-info">
              <div className="skeleton skeleton-temp"></div>
              <div className="skeleton skeleton-description"></div>
              <div className="skeleton skeleton-minmax"></div>
            </div>
          </div>
        ) : (
          <div className="previsao-geral-min">
            <div className="previsao-tem">
              <div className="icon-prev">
                <img
                  src={getWeatherIcon(weatherData?.icone)}
                  alt="icon-previsao do tempo"
                />
              </div>
              <div className="valor-prev">
                <span className="prev-temp">
                  {weatherData?.temperatura.toFixed(1)}°C
                </span>
                <span className="prev-temp-decription">
                  {weatherData?.descricao}
                </span>
              </div>
              <div className="valor-max-min">
                <span className="prev-temp-max">
                  Max:{weatherData?.temperaturaMaxima.toFixed(1)}
                </span>
                <span className="prev-temp-min">
                  Min:{weatherData?.temperaturaMinima.toFixed(1)}
                </span>
              </div>
            </div>
            <div className="previsao-umi-vent">
              <div className="icon-unid">
                <img src={weatherIcons[35]} alt="icon umidade" />
                <span>{weatherData?.umidade.toFixed(1)}%</span>
              </div>
              <div className="icon-vent">
                <img src={weatherIcons[36]} alt="icon vento" />
                <span>{weatherData?.velocidadeVento.toFixed(2)}km/h</span>
              </div>
            </div>
            <span className="vl-cidade">Cidade:{weatherData?.cidade}</span>
          </div>
        )}
      </div>
    </ConteinerWidgets>
  );
}
