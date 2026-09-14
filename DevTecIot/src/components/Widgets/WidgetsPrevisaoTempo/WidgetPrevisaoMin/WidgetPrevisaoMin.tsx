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

  const [latitude, setLatitude] =
    useState<number>();

  const [longitude, setLongitude] =
    useState<number>();

  const [weatherData, setWeatherData] =
    useState<WeatherBasic>();


  // =====================================================
  // OBTER LOCALIZAÇÃO
  // =====================================================

  useEffect(() => {

    if (!navigator.geolocation) {

      alert(
        "Seu navegador não suporta geolocalização."
      );

      setLoading(false);

      return;
    }

    navigator.geolocation.getCurrentPosition(

      (position) => {

        setLatitude(
          position.coords.latitude
        );

        setLongitude(
          position.coords.longitude
        );

      },

      (error) => {

        console.error(
          "Erro ao obter localização:",
          error
        );

        setLoading(false);

      }

    );

  }, []);


  // =====================================================
  // BUSCAR CLIMA ATUAL
  // =====================================================

  async function buscarPrevisaoTempo() {

    if (
      latitude !== undefined &&
      longitude !== undefined
    ) {

      try {

        const resposta = await api.get(
          `/weather/basic?lat=${latitude}&lon=${longitude}`
        );

        setWeatherData(
          resposta.data
        );

        console.log(
          "Previsão do tempo:",
          resposta.data
        );

      } catch (e: any) {

        console.error(
          "Erro ao buscar previsão do tempo:",
          e
        );

        alert(
          `Erro ao buscar previsão do tempo.
          ${e.response?.data?.mensagem ?? ""}
          ${e.status ?? ""}`
        );

      } finally {

        setLoading(false);

      }

    }

  }


  // =====================================================
  // BUSCA QUANDO A LOCALIZAÇÃO ESTIVER DISPONÍVEL
  // =====================================================

  useEffect(() => {

    buscarPrevisaoTempo();

  }, [latitude, longitude]);


  // =====================================================
  // RENDER
  // =====================================================

  return (

    <ConteinerWidgets
      titulo="TestePrevisãoMax"
      id="2"
      preview={false}
    >

      <div className="conteiner-min-previsa">

        {loading ? (

          // =================================================
          // LOADING
          // =================================================

          <div className="weather-loading">

            <div className="weather-loading-icon"></div>

            <div className="weather-loading-info">

              <div className="skeleton skeleton-temp"></div>

              <div className="skeleton skeleton-description"></div>

              <div className="skeleton skeleton-minmax"></div>

            </div>

          </div>

        ) : (

          // =================================================
          // CLIMA ATUAL
          // =================================================

          <div className="previsao-geral-min">

            <div className="previsao-tem">


              {/* ===========================================
                  ÍCONE DO CLIMA ATUAL
              =========================================== */}

              <div className="icon-prev">

                <img
                  src={getWeatherIcon(
                    weatherData?.icone
                  )}
                  alt="Ícone da previsão do tempo"
                />

              </div>


              {/* ===========================================
                  TEMPERATURA E DESCRIÇÃO
              =========================================== */}

              <div className="valor-prev">

                <span className="prev-temp">

                  {weatherData?.temperatura !== undefined
                    ? weatherData.temperatura.toFixed(1)
                    : "--"
                  }

                  °C

                </span>


                <span className="prev-temp-decription">

                  {weatherData?.descricao ?? "--"}

                </span>

              </div>


              {/* ===========================================
                  MÁXIMA E MÍNIMA
              =========================================== */}

              <div className="valor-max-min">

                <span className="prev-temp-max">

                  Max:

                  {weatherData?.temperaturaMaxima !== undefined
                    ? weatherData.temperaturaMaxima.toFixed(1)
                    : "--"
                  }

                  °C

                </span>


                <span className="prev-temp-min">

                  Min:

                  {weatherData?.temperaturaMinima !== undefined
                    ? weatherData.temperaturaMinima.toFixed(1)
                    : "--"
                  }

                  °C

                </span>

              </div>

            </div>


            {/* =============================================
                UMIDADE E VENTO
            ============================================= */}

            <div className="previsao-umi-vent">


              {/* ===========================================
                  UMIDADE
              =========================================== */}

              <div className="icon-unid">

                <img
                  src={weatherIcons[35]}
                  alt="Ícone de umidade"
                />

                <span>

                  {weatherData?.umidade !== undefined
                    ? weatherData.umidade.toFixed(1)
                    : "--"
                  }

                  %

                </span>

              </div>


              {/* ===========================================
                  VENTO
              =========================================== */}

              <div className="icon-vent">

                <img
                  src={weatherIcons[36]}
                  alt="Ícone de vento"
                />

                <span>

                  {weatherData?.velocidadeVento !== undefined
                    ? weatherData.velocidadeVento.toFixed(2)
                    : "--"
                  }

                  km/h

                </span>

              </div>

            </div>


            {/* =============================================
                CIDADE
            ============================================= */}

            <span className="vl-cidade">

              Cidade:
              {weatherData?.cidade ?? "--"}

            </span>

          </div>

        )}

      </div>

    </ConteinerWidgets>

  );
}