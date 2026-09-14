import icone1 from "../assets/icones-previsao-tempo/1.png";
import icone2 from "../assets/icones-previsao-tempo/2.png";
import icone3 from "../assets/icones-previsao-tempo/3.png";
import icone4 from "../assets/icones-previsao-tempo/4.png";
import icone5 from "../assets/icones-previsao-tempo/5.png";
import icone6 from "../assets/icones-previsao-tempo/6.png";
import icone7 from "../assets/icones-previsao-tempo/7.png";
import icone8 from "../assets/icones-previsao-tempo/8.png";
import icone9 from "../assets/icones-previsao-tempo/9.png";
import icone10 from "../assets/icones-previsao-tempo/10.png";
import icone11 from "../assets/icones-previsao-tempo/11.png";
import icone12 from "../assets/icones-previsao-tempo/12.png";
import icone13 from "../assets/icones-previsao-tempo/13.png";
import icone14 from "../assets/icones-previsao-tempo/14.png";
import icone15 from "../assets/icones-previsao-tempo/15.png";
import icone16 from "../assets/icones-previsao-tempo/16.png";
import icone17 from "../assets/icones-previsao-tempo/17.png";
import icone18 from "../assets/icones-previsao-tempo/18.png";
import icone19 from "../assets/icones-previsao-tempo/19.png";
import icone20 from "../assets/icones-previsao-tempo/20.png";
import icone21 from "../assets/icones-previsao-tempo/21.png";
import icone22 from "../assets/icones-previsao-tempo/22.png";
import icone23 from "../assets/icones-previsao-tempo/23.png";
import icone24 from "../assets/icones-previsao-tempo/24.png";
import icone25 from "../assets/icones-previsao-tempo/25.png";

export function getWeatherIcon(
  iconCode?: string
): string {

  switch (iconCode) {

    // ==========================================
    // 01 - CÉU LIMPO
    // ==========================================

    // Dia
    case "01d":
      return icone2;

    // Noite
    case "01n":
      return icone14;


    // ==========================================
    // 02 - POUCAS NUVENS
    // ==========================================

    // Dia
    case "02d":
      return icone1;

    // Noite
    case "02n":
      return icone4;


    // ==========================================
    // 03 - NUVENS DISPERSAS
    // ==========================================

    case "03d":
      return icone6;

    case "03n":
      return icone5;


    // ==========================================
    // 04 - MUITAS NUVENS
    // ==========================================

    case "04d":
      return icone7;

    case "04n":
      return icone5;


    // ==========================================
    // 09 - PANCADAS DE CHUVA
    // ==========================================

    case "09d":
      return icone11;

    case "09n":
      return icone12;


    // ==========================================
    // 10 - CHUVA
    // ==========================================

    case "10d":
      return icone13;

    case "10n":
      return icone12;


    // ==========================================
    // 11 - TROVOADA
    // ==========================================

    case "11d":
      return icone8;

    case "11n":
      return icone9;


    // ==========================================
    // 13 - NEVE
    // ==========================================

    case "13d":
      return icone23;

    case "13n":
      return icone19;


    // ==========================================
    // 50 - NÉVOA
    // ==========================================

    case "50d":
    case "50n":
      return icone18;


    // ==========================================
    // PADRÃO
    // ==========================================

    default:
      return icone6;
  }
}