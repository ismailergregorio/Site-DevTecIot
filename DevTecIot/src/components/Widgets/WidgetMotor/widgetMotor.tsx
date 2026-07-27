import ConteinerWidgets from "../ConteinerWidgets/conteinerWidget";
import "./css-widgetMortor.css";
import "../css-widgets.css";
import MotorIcon from "../../../assets/icon-motor-none.svg?react";
import type { Topico } from "../../modalConfiguracaoDevice/modalConfigWidgets";
import type { Dispositivo } from "../../../types/Types";
import { useContext, useEffect, useState } from "react";
import { WebSocketContext } from "../../../context/WebSocket";
import { EnviarMesagen } from "../../../model/EnviarMesagen";
import { Circle } from "lucide-react";

type comandos = {
  comando: boolean;
};

type payloadWidget = {
  dados: comandos;
  deviceId: string;
  topic: string;
};

export default function WidgetMotor({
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
  const [valorStatus, setValorStatus] = useState<boolean>(false);

  const topcoStatus = `${dadosDevice?.deviceId}/${topcos
    .find((t) => t.nome === "topcoStatus")
    ?.valor.replace(/\//g, "")
    .trim()}`;

  const topcoComando = `${dadosDevice?.deviceId}/${topcos
    .find((t) => t.nome === "topcoComando")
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
    setValorStatus(ms.dados.comando);

    setHora(new Date().toLocaleTimeString("pt-BR"));
  }, [nMensagem]);

  function ClickGerenciar() {
    if (!ws?.conectado) return;
    EnviarMesagen(ws.client, {
      topic: topcoComando,
      dados: {
        comando: !valorStatus,
      },
    });
    setValorStatus(!valorStatus);
  }

  const dados = {
    titulo: "Lampada Sala",
    id: "0002",
    preview: false,
    icone: "Lightbulb",
  };
  return (
    <ConteinerWidgets
      id={dadosDevice?.id?dadosDevice?.deviceId:""} preview={false} titulo={nome}
    >
      <div className="c-motor">
        <div className="m-icon">
          <MotorIcon className="icom-m" />
          <span className="v-status">
            {status ? "Ligado" : "Desligado"}
          </span>
          <span className={`v-status-conect ${hora ? "t-on" : "t-off"}`}>
            <Circle
              className={`status-${hora ? "online" : "offline"}`}
              size={10}
            />
            {!status ? "Online" : "Offline"}
          </span>
        </div>
        <div className="m-valor">
          <button
            className={`b-moto ${!status ? `b-on` : `b-off`}`}
            onClick={() => ClickGerenciar()}
          >
            {!status ? "Ligar" : "Desligar"}
          </button>
        </div>
      </div>
      <span className="t-status">Ultima Atualização:{hora}</span>
    </ConteinerWidgets>
  );
}
