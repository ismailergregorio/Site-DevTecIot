import "./css-WidgetPrevisaoMax.css";
import "../css-WidgetPrevisaoMain.css";

import { weatherIcons } from "../../../../utils/iconPrevisaoTempo";
import ConteinerWidgets from "../../ConteinerWidgets/conteinerWidget";

import { useEffect, useState } from "react";

import api from "../../../../Services/Api";

import type { WeatherMax } from "../../../../types/Types";

import { getWeatherIcon } from "../../../../Services/getIcomPrevisao";

export default function WidgetPrevisaoMax() {

  const [loading, setLoading] = useState(true);

  const [latitude, setLatitude] =
    useState<number>();

  const [longitude, setLongitude] =
    useState<number>();

  const [weatherData, setWeatherData] =
    useState<WeatherMax>();


  // =====================================================
  // DIA DA SEMANA
  // =====================================================

  function obterDiaSemana(data: string): string {

    return new Intl.DateTimeFormat("pt-BR", {
      weekday: "short",
    }).format(new Date(data));

  }


  // =====================================================
  // DIA / MÊS
  // =====================================================

  function formatarDiaMes(data: string): string {

    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
    }).format(new Date(data));

  }


  // =====================================================
  // GEOLOCALIZAÇÃO
  // =====================================================

  useEffect(() => {

    if (!navigator.geolocation) {

      alert(
        "Seu navegador não suporta geolocalização."
      );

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

        console.error(error);

      },

    );

  }, []);


  // =====================================================
  // BUSCAR PREVISÃO
  // =====================================================

  async function buscarPrevisaoTempo() {

    if (
      latitude !== undefined &&
      longitude !== undefined
    ) {

      try {

        const resposta = await api.get(
          `/weather/max?lat=${latitude}&lon=${longitude}`
        );

        setWeatherData(
          resposta.data
        );

        console.log(
          "Dados do clima:",
          resposta.data
        );

      } catch (e: any) {

        console.error(
          "Erro ao buscar previsão do tempo:",
          e
        );

        alert(
          `Erro ao buscar previsão do tempo. Por favor, tente novamente.
          ${e.response?.data?.mensagem ?? ""}
          ${e.status ?? ""}`
        );

      } finally {

        setLoading(false);

      }

    }

  }


  // =====================================================
  // BUSCA QUANDO LAT/LON ESTIVEREM DISPONÍVEIS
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
      id="1"
      preview={false}
    >

      <div className="conteiner-max-previsa">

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

          <>

            {/* =============================================
                CLIMA ATUAL
            ============================================= */}

            <div className="previsao-geral">

              <div className="previsao-tem">

                <div className="icon-prev">

                  <img
                    src={getWeatherIcon(
                      weatherData?.icone
                    )}
                    alt="icon-previsao do tempo"
                  />

                </div>


                <div className="valor-prev">

                  <span className="prev-temp">

                    {weatherData?.temperatura.toFixed(1)}
                    °C

                  </span>


                  <span className="prev-temp-decription">

                    {weatherData?.descricao}

                  </span>

                </div>


                <div className="valor-max-min">

                  <span className="prev-temp-max">

                    Max:
                    {weatherData?.temperaturaMaxima.toFixed(1)}
                    °C

                  </span>


                  <span className="prev-temp-min">

                    Min:
                    {weatherData?.temperaturaMinima.toFixed(1)}
                    °C

                  </span>

                </div>

              </div>


              {/* ===========================================
                  UMIDADE / VENTO
              =========================================== */}

              <div className="previsao-umi-vent">

                <div className="icon-unid">

                  <img
                    src={weatherIcons[35]}
                    alt="icon umidade"
                  />

                  <span>
                    {weatherData?.umidade}%
                  </span>

                </div>


                <div className="icon-vent">

                  <img
                    src={weatherIcons[36]}
                    alt="icon vento"
                  />

                  <span>

                    {weatherData?.velocidadeVento.toFixed(2)}
                    km/h

                  </span>

                </div>

              </div>


              <span className="vl-cidade">

                Cidade:
                {weatherData?.cidade}

              </span>

            </div>


            {/* =============================================
                PREVISÃO DOS PRÓXIMOS 5 DIAS
            ============================================= */}

            <div className="previsao-semanal">

              {weatherData?.previsao.map(
                (p, index) => (

                  <div
                    key={index}
                    className="prev-semanal"
                  >

                    {/* ================================
                        DATA
                    ================================= */}

                    <div className="date-valor">

                      <span className="day">

                        {obterDiaSemana(
                          p.data
                        )}

                      </span>


                      <span className="day-nuber">

                        {formatarDiaMes(
                          p.data
                        )}

                      </span>

                    </div>


                    {/* ================================
                        ÍCONE DO DIA
                    ================================= */}

                    <img
                      src={getWeatherIcon(
                        p.icone
                      )}
                      alt={`Previsão para ${p.data}`}
                    />


                    {/* ================================
                        TEMPERATURA
                    ================================= */}

                    <div className="value-temp">

                      <span className="prev-semanal-value">

                        {p.temperaturaMaxima.toFixed(1)}
                        °C

                      </span>


                      <span className="prev-semanal-value">

                        {p.temperaturaMinima.toFixed(1)}
                        °C

                      </span>

                    </div>

                  </div>

                )
              )}

            </div>

          </>

        )}

      </div>

    </ConteinerWidgets>

  );
}