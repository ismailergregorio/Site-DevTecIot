import ConteinerWidgets from "../ConteinerWidgets/conteinerWidget";
import "./css-widgetSlide.css";
import { useContext, useEffect, useState } from "react";
import IconFan from "../../../assets/fan.svg?react";
import { EnviarMesagen } from "../../../model/EnviarMesagen";
import { WebSocketContext } from "../../../context/WebSocket";
import type { Topico } from "../../modalConfiguracaoDevice/modalConfigWidgets";
import type { Dispositivo } from "../../../types/Types";
import { Circle } from "lucide-react";

type comandos = {
  comando: any;
};

type payloadWidget = {
  dados: comandos;
  deviceId: string;
  topic: string;
};

export default function WidgetSlider({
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

  const [valor, setValor] = useState(10);
  const [hora, setHora] = useState("");

  const topcoStatus = `${dadosDevice?.deviceId}/${topcos
    .find((t) => t.nome === "topcoStatus")
    ?.valor.replace(/\//g, "")
    .trim()}`;

  const topcoBusca = `${dadosDevice?.deviceId}/${topcos
    .find((t) => t.nome === "topcoComando")
    ?.valor.replace(/\//g, "")
    .trim()}`;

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

  function AjustaValor(valor: any) {
    if (!ws?.client || !ws.conectado || !dadosDevice?.deviceId) return;
    console.log(topcoBusca);

    EnviarMesagen(ws.client, {
      topic: topcoBusca,
      dados: {
        comando: Number(valor),
      },
    });

    console.log(valor);
  }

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

  return (
    <ConteinerWidgets id={dadosDevice?.id?dadosDevice?.deviceId:""} preview={false} titulo={nome}>
      <div className="c-slider">
        <div className="v-slider">
          <div className="c-iconn">
            <IconFan className="icon-fan" />
          </div>
          <div className="text-info">
            <span className="t-nivel" t-valor>
              {valor}%
            </span>
            <span className="t-status">Status: Ligado</span>
            <span className={`v-status-conect ${hora ? "t-on" : "t-off"}`}>
              <Circle
                className={`status-${hora ? "online" : "offline"}`}
                size={10}
              />
              {status ? "Online" : "Offline"}
            </span>
          </div>
        </div>
        <div className="c-controle">
          <input
            className="slider"
            type="range"
            value={valor}
            onChange={(e) => {
              setValor(Number(e.target.value));
              AjustaValor(e.target.value);
            }}
          />
          <span className="t-valor">{valor}</span>
        </div>
      </div>
      <span className="t-status">Ultima Alização:{hora}</span>
    </ConteinerWidgets>
  );
}
