import { useContext, useEffect, useState } from "react";
import ConteinerWidgets from "../ConteinerWidgets/conteinerWidget";
import "./css-WidgetCaixaDeAgua.css";
import type { Dispositivo, Topico } from "../../../types/Types";
import { WebSocketContext } from "../../../context/WebSocket";
import { EnviarMesagen } from "../../../model/EnviarMesagen";

type comandos = {
  comando: any;
};

type payloadWidget = {
  dados: comandos;
  deviceId: string;
  topic: string;
};

export default function WidgetCaixaDeAgua({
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
  // const valor = 60;

  const ws = useContext(WebSocketContext);

  const [status, setStatus] = useState<boolean>();

  const [valor, setValor] = useState(0);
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

    if (ultimaMensagem?.payload.topic !== `iot/${topcoStatus}`) return;

    const ms = ultimaMensagem.payload as payloadWidget;
    console.log(ms);
    setStatus((prev) => (prev === ms.dados.comando ? prev : ms.dados.comando));
    setValor(ms.dados.comando);
    setHora(new Date().toLocaleTimeString("pt-BR"));
  }, [ultimaMensagem]);

  return (
    <ConteinerWidgets id={dadosDevice?.id?dadosDevice?.deviceId:""} preview={false} titulo={nome}>
      <div className="widgetCaixa">
        <div className="info-header">
          <span className="v-tank">{valor}%</span>
          <div className="info">
            <span>Altura: 1.20 m</span>
            <span>Capacidade: 1.00 m³</span>
          </div>
        </div>
        <div className="caixa">
          <div className={`tank ${valor <= 20 ? "danger" : valor <= 50 ? "warning" : "normal"}`}>
            <div
              className="water"
              style={{
                height: `${valor}%`,
              }}
            >
              <svg
                className="waves"
                viewBox="0 0 1200 120"
                preserveAspectRatio="none"
              >
                <path d="M0,40 C150,80 350,0 600,40 C850,80 1050,0 1200,40 L1200,120 L0,120 Z" />
              </svg>

              <svg
                className="waves waves2"
                viewBox="0 0 1200 120"
                preserveAspectRatio="none"
              >
                <path d="M0,50 C200,10 400,90 600,50 C800,10 1000,90 1200,50 L1200,120 L0,120 Z" />
              </svg>
            </div>
          </div>
          <div className="legendaCaixa">
            <span>100%</span>
            <span>75%</span>
            <span>50%</span>
            <span>25%</span>
            <span>0%</span>
          </div>
        </div>
      </div>
      <span className="t-status">Ultima Atulização:{hora}</span>
    </ConteinerWidgets>
  );
}
