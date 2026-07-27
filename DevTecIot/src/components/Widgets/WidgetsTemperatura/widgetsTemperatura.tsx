import { Circle, Thermometer } from "lucide-react";
import ConteinerWidgets from "../ConteinerWidgets/conteinerWidget";
import "./css-widgetsTemperatura.css";

import GraficoWidget from "../../Grafico/GraficoWidgets";
import type { Dispositivo, Topico } from "../../../types/Types";
import { useContext, useEffect, useState } from "react";
import { WebSocketContext } from "../../../context/WebSocket";
import api from "../../../Services/Api";
import { EnviarMesagen } from "../../../model/EnviarMesagen";

type comandos = {
  comando: any;
};

type payloadWidget = {
  dados: comandos;
  deviceId: string;
  topic: string;
};

export default function WidgetTemperatura({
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

  const [dadosTopco, setDadosTopco] = useState();
  const [status, setStatus] = useState<boolean>();

  const [valor, setValor] = useState(0);
  const [hora, setHora] = useState("");

  const topcoStatus = `${dadosDevice?.deviceId}/${topcos
    .find((t) => t.nome === "topcoStatus")
    ?.valor.replace(/\//g, "")
    .trim()}`;

  const topcoBusca = `${dadosDevice?.deviceId}/${topcos
    .find((t) => t.nome === "topcoBusca")
    ?.valor.replace(/\//g, "")
    .trim()}`;

  async function buscarDadosDB() {
    if (!dadosDevice) return;
    try {
      const r = await api.get(`/mensagem/topc`, {
        params: {
          topco: "iot/" + topcoBusca,
        },
      });
      console.log(r?.data);
      const newM = r?.data.map((item: any) => ({
        x: new Date(item.dataCriacao.slice(0, 23)).getTime() + 21 * 60 * 60 * 1000,
        y: item.payload.dados.comando,
      }));

      setDadosTopco(newM);
      console.log(newM);
    } catch (erro: any) {
      console.error(erro);
    }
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
    buscarDadosDB();
    setHora(new Date().toLocaleTimeString("pt-BR"));
  }, [ultimaMensagem]);

  const dados = {
    titulo: "Lampada Sala",
    id: "0001",
    icone: "Lightbulb",
    preview: preview,
  };

  const temaTemperatura = {
    titulo: "Temperatura",
    linha: "var(--var-widget-roxo)",
    preenchimentoSuperior: "rgba(168,85,247,.45)",
    preenchimentoInferior: "rgba(168,85,247,0)",
    fundo: "transparent",
  };

  return (
    <ConteinerWidgets id={dadosDevice?.id?dadosDevice?.deviceId:""} preview={false} titulo={nome}>
      <div className="w">
        <div className="c-temp">
          <div className="c-icon">
            <Thermometer className="icom-temp" />
          </div>
          <div className="v-temp">
            <h2 className="v-temp-valor">{valor}°C</h2>
            <span className="v-temp-max">Máxima: 30.2 °C</span>
            <span className="v-temp-min">Minima: 22.1 °C</span>{" "}
            <span className={`v-status-conect ${hora ? "t-on" : "t-off"}`}>
              <Circle
                className={`status-${hora ? "online" : "offline"}`}
                size={10}
              />
              {status ? "Online" : "Offline"}
            </span>
          </div>
        </div>
        <div className="wd-charts">
          <GraficoWidget tema={temaTemperatura} dados={dadosTopco} />
        </div>
      </div>
      <span className="t-status">Ultima Atualização:{hora}</span>
    </ConteinerWidgets>
  );
}
