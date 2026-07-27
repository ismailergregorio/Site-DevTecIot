import {
  Circle,
  Signal,
  SignalHigh,
  SignalIcon,
  SignalLow,
  SignalMedium,
  SignalZero,
  Wifi,
} from "lucide-react";
import ConteinerWidgets from "../ConteinerWidgets/conteinerWidget";
import "./css-widgetSinal.css";
import type { Dispositivo, Topico } from "../../../types/Types";
import { useContext, useEffect, useState } from "react";
import { EnviarMesagen } from "../../../model/EnviarMesagen";
import api from "../../../Services/Api";
import { WebSocketContext } from "../../../context/WebSocket";
import { color } from "highcharts";

type comandos = {
  comando: any;
};

type payloadWidget = {
  dados: comandos;
  deviceId: string;
  topic: string;
};

export default function WidgetSinal({
  preview = false,
  topcos = [],
  dadosDevice,
  nome
}: {
  preview: boolean;
  topcos: Topico[];
  dadosDevice?: Dispositivo;
  nome:string
}) {
  const ws = useContext(WebSocketContext);

  const [status, setStatus] = useState<boolean>();

  const [valor, setValor] = useState(-100);
  const [hora, setHora] = useState("");

  const topcoStatus = `${dadosDevice?.deviceId}/${topcos
    .find((t) => t.nome === "topcoStatus")
    ?.valor.replace(/\//g, "")
    .trim()}`;

  const topcoBusca = `${dadosDevice?.deviceId}/${topcos
    .find((t) => t.nome === "topcoComando")
    ?.valor.replace(/\//g, "")
    .trim()}`;

  function qualidadeWiFi() {
    const rssi = valor;

    if (rssi >= -50)
      return {
        componente: <Wifi strokeWidth={3} className="mos-sinal" />,
        status: "Excelente",
      };

    if (rssi >= -60)
      return {
        componente: <Signal strokeWidth={3} className="mos-sinal" />,
        status: "Muito Bom",
      };

    if (rssi >= -67)
      return {
        componente: <SignalHigh strokeWidth={3} className="mos-sinal" />,
        status: "Bom",
      };

    if (rssi >= -75)
      return {
        componente: <SignalMedium strokeWidth={3} className="mos-sinal" />,
        status: "Regular",
      };

    if (rssi >= -85)
      return {
        componente: <SignalLow strokeWidth={3} className="mos-sinal" />,
        status: "Fraco",
      };

    return {
      componente: <SignalZero strokeWidth={3} className="mos-sinal" />,
      status: "Muito Fraco",
    };
  }

  useEffect(() => {
    if (!ws?.client || !ws.conectado || !dadosDevice?.deviceId) return;
    console.log(topcoStatus);

    EnviarMesagen(ws.client, {
      topic: topcoStatus,
      dados: {
        comando: true,
      },
    });
  }, [ws?.client, ws?.conectado, dadosDevice]);

  const ultimaMensagem = ws?.mensagens.at(-1);

  useEffect(() => {
    if (!ultimaMensagem) return;

    if (ultimaMensagem?.payload.topic !== `iot/${topcoBusca}`) return;

    const ms = ultimaMensagem.payload as payloadWidget;
    console.log(ms);
    setStatus((prev) => (prev === ms.dados.comando ? prev : ms.dados.comando));
    setValor(ms.dados.comando);
    setHora(new Date().toLocaleTimeString("pt-BR"));
  }, [ultimaMensagem]);

  const dados = {
    titulo: "Lampada Sala",
    id: "0003",
    icone: "Lightbulb",
    preview: preview,
  };

  return (
    <ConteinerWidgets
      id={dadosDevice?.id?dadosDevice?.deviceId:""} preview={false} titulo={nome}
    >
      <div className="c-sinal">
        <div className="i-con-s">
          <Wifi className="icom-sinal" />
        </div>
        <div className="v-sinal">
          <h2 className="v-sinal-valor">{valor}rssi</h2>
          <span className="v-sinal-id">{qualidadeWiFi().status}</span>
          <span className={`v-status-conect ${hora ? "t-on" : "t-off"}`}>
            <Circle
              className={`status-${hora ? "online" : "offline"}`}
              size={10}
            />
            {status ? "Online" : "Offline"}
          </span>
        </div>
      </div>
      <div className="c-master-sinal">{qualidadeWiFi().componente}</div>
      <span className="t-status">Ultima Atualização:{hora}</span>
    </ConteinerWidgets>
  );
}
