import { Circle, Zap } from "lucide-react";
import ConteinerWidgets from "../ConteinerWidgets/conteinerWidget";
import "./css-widgetsConsumo.css";
// import Grafico from "../../Grafico/Grafico";
import GraficoWidget from "../../Grafico/GraficoWidgets";
import type { Dispositivo, Topico } from "../../../types/Types";
import { useContext, useEffect, useState } from "react";
import { WebSocketContext } from "../../../context/WebSocket";
import { EnviarMesagen } from "../../../model/EnviarMesagen";
import api from "../../../Services/Api";

type comandos = {
  comando: any;
};

type payloadWidget = {
  dados: comandos;
  deviceId: string;
  topic: string;
};

export default function WidgetConsumo({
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
        x: new Date(item.dataCriacao.substring(0, 23)).getTime(),
        y: item.payload.dados.comando,
      }));

      setDadosTopco(newM);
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
    id: "0002",
    preview: preview,
    icone: "Lightbulb",
  };

  const temaTemperatura = {
    titulo: "Temperatura",
    linha: "var(--var-widget-amarelo)",
    preenchimentoSuperior: "#ebbe1977",
    preenchimentoInferior: "#ebbe1915",
    fundo: "transparent",
  };

  return (
    <ConteinerWidgets
      id={dadosDevice?.id?dadosDevice?.deviceId:""} preview={false} titulo={nome}
    >
      <div className="w">
        <div className="c-con">
          <div className="c-icom">
            <Zap className="icom-con" />
          </div>
          <div className="v-con">
            <h2 className="v-con-valor">{valor} W</h2>
            <span className="v-con-id">Hoje: 3.62 kWh</span>
            <span className={`v-status-conect ${hora ? "t-on" : "t-off"}`}>
              <Circle
                className={`status-${hora ? "online" : "offline"}`}
                size={10}
              />
              {status ? "Online" : "Offline"}
            </span>
          </div>
        </div>
        <div>
          <GraficoWidget tema={temaTemperatura} dados={dadosTopco} />
        </div>
      </div>

      <span className="t-status">Ultima Atualização:{hora}</span>
    </ConteinerWidgets>
  );
}
