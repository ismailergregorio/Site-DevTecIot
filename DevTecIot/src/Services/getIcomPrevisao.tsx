import chuvaTrovoada from "../assets/icones-previsao-tempo/chuva-trovoada.png";
import chuvendo from "../assets/icones-previsao-tempo/chuvendo.png";
import chuvas from "../assets/icones-previsao-tempo/chvas.PNG"
import chuvasArcoires from "../assets/icones-previsao-tempo/chvas-arcoires.PNG";
import forteChuva from "../assets/icones-previsao-tempo/forte-chuva.png";

import icomUmid from "../assets/icones-previsao-tempo/Icom Umid.png";
import icomVent from "../assets/icones-previsao-tempo/Icom Vent.png";

import nevasca from "../assets/icones-previsao-tempo/nevasca.png";
import neve from "../assets/icones-previsao-tempo/neve.png";
import neveChuva from "../assets/icones-previsao-tempo/neve-chuva.png";

import nublado from "../assets/icones-previsao-tempo/nublado.png";
import nuvem from "../assets/icones-previsao-tempo/nuvem.png";
import nuvemNuvens from "../assets/icones-previsao-tempo/nuvem-nuvens.png";

import previsaoTempoIcones from "../assets/icones-previsao-tempo/previsão do tempo icones.png";

import sol from "../assets/icones-previsao-tempo/sol.png";
import solEntreNuvem from "../assets/icones-previsao-tempo/sol-entre-nuvem.png";

import tornado from "../assets/icones-previsao-tempo/tornado.png";
import trovoada from "../assets/icones-previsao-tempo/trovoada.png";

import ventania from "../assets/icones-previsao-tempo/ventania.png";
import vento from "../assets/icones-previsao-tempo/vento.png";


export const weatherIcons = {
  "chuva-trovoada": chuvaTrovoada,
  "chuvendo": chuvendo,
  "chuvas": chuvas,
  "chuvas-arcoires": chuvasArcoires,
  "forte-chuva": forteChuva,

  "Icom Umid": icomUmid,
  "Icom Vent": icomVent,

  "nevasca": nevasca,
  "neve": neve,
  "neve-chuva": neveChuva,

  "nublado": nublado,
  "nuvem": nuvem,
  "nuvem-nuvens": nuvemNuvens,

  "previsão do tempo icones": previsaoTempoIcones,

  "sol": sol,
  "sol-entre-nuvem": solEntreNuvem,

  "tornado": tornado,
  "trovoada": trovoada,

  "ventania": ventania,
  "vento": vento,
};


export function getWeatherIcon(iconCode?: string): string {

  switch (iconCode) {

    // ☀️ Céu limpo
    case "01d":
    case "01n":
      return weatherIcons["sol"];


    // 🌤️ Poucas nuvens
    case "02d":
    case "02n":
      return weatherIcons["sol-entre-nuvem"];


    // ☁️ Nuvens dispersas
    case "03d":
    case "03n":
      return weatherIcons["nuvem"];


    // ☁️ Muitas nuvens
    case "04d":
    case "04n":
      return weatherIcons["nublado"];


    // 🌧️ Pancadas de chuva
    case "09d":
    case "09n":
      return weatherIcons["chuvas"];


    // 🌧️ Chuva
    case "10d":
    case "10n":
      return weatherIcons["chuvendo"];


    // ⛈️ Trovoada
    case "11d":
    case "11n":
      return weatherIcons["chuva-trovoada"];


    // ❄️ Neve
    case "13d":
    case "13n":
      return weatherIcons["neve"];


    // 🌫️ Névoa
    case "50d":
    case "50n":
      return weatherIcons["nublado"];


    // Caso não reconheça o código
    default:
      return weatherIcons["nublado"];
  }
}