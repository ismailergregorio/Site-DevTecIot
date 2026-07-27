import { Circle, Lamp, Lightbulb, Power } from "lucide-react";
import { LucideIcons, type LucideIconName } from "../../../utils/lucideIcon";
import ConteinerWidgets from "../ConteinerWidgets/conteinerWidget";
import "./css-widgetsEstado.css";
import type { Dispositivo, Topico } from "../../../types/Types";
import { useContext, useEffect, useState } from "react";
import { WebSocketContext } from "../../../context/WebSocket";
import { EnviarMesagen } from "../../../model/EnviarMesagen";

type comandos = {
  comando: boolean;
};

type payloadWidget = {
  dados: comandos;
  deviceId: string;
  topic: string;
};

type Props = {
  icon: LucideIconName;
};
export default function WidgetsButon({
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
  const [conectado, setConectado] = useState<boolean>(false);

  const ws = useContext(WebSocketContext);

  const [status, setStatus] = useState<boolean>();

  const [hora, setHora] = useState("");

  const topcoStatus = `${dadosDevice?.deviceId}/${topcos
    .find((t) => t.nome === "topcoStatus")
    ?.valor.replace(/\//g, "")
    .trim()}`;

  const topcoLigar = `${dadosDevice?.deviceId}/${topcos
    .find((t) => t.nome === "topcoLiga")
    ?.valor.replace(/\//g, "")
    .trim()}`;

  const topcoDesligar = `${dadosDevice?.deviceId}/${topcos
    .find((t) => t.nome === "topcoDesliga")
    ?.valor.replace(/\//g, "")
    .trim()}`;

  useEffect(() => {
    if (!ws?.client || !ws.conectado) return;

    EnviarMesagen(ws.client, {
      topic: topcoStatus,
      dados: {
        comando: true,
      },
    });
  }, [ws?.client, ws?.conectado]);

  const nMensagem = ws?.mensagens.at(-1);

  useEffect(() => {
    if (nMensagem?.payload.topic !== `iot/${topcoStatus}`) return;

    const ms = nMensagem.payload as payloadWidget;

    setStatus(ms.dados.comando);

    setHora(new Date().toLocaleTimeString("pt-BR"));
  }, [nMensagem]);

  function activeOn() {
    if (!ws?.conectado) return;
    EnviarMesagen(ws.client, {
      topic: topcoLigar,
      dados: {
        comando: true,
      },
    });
  }

  function activeOff() {
    if (!ws?.conectado) return;
    EnviarMesagen(ws.client, {
      topic: topcoDesligar,
      dados: {
        comando: true,
      },
    });
  }

  const dados = preview
    ? {
        titulo: "Lampada Sala",
        id: "0001",
        icone: "Lightbulb",
      }
    : {
        titulo: "",
        id: "",
        icone: "Lightbulb",
      };

  return (
    <ConteinerWidgets id={dadosDevice?.id?dadosDevice?.deviceId:""} preview={false} titulo={nome}>
      <div className="w">
        <div className="w-info">
          <div className={`e-icon ${status ? "on" : "off"}`}>
            <Lightbulb className={`wicon i-${status ? "on" : "off"}`} />
          </div>
          {/* class"f-on" ou "f-of" */}
          {conectado}
          <span className={`f-statusM f-${status ? "on" : "off"}`}>
            {status ? "ON" : "OFF"}
          </span>
          <span className={`v-status-conect ${hora ? "t-on" : "t-off"}`}>
            <Circle
              className={`status-${hora ? "online" : "offline"}`}
              size={10}
            />
            {status ? "Online" : "Offline"}
          </span>
        </div>
        <div className="c-buttons">
          <button
            className={!status ? `w-buttom b-on` : `w-buttom b-on opc`}
            onClick={() => activeOn()}
          >
            <Power />
            Ligar
          </button>
          <button
            className={status ? `w-buttom b-off` : `w-buttom b-off opc`}
            onClick={() => activeOff()}
          >
            <Power />
            Desligar
          </button>
        </div>
        
      </div>
      <span className="t-status">Ultima Atualização: {hora}</span>
    </ConteinerWidgets>
  );
}
