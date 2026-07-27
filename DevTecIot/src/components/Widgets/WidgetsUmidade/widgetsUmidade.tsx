import { Circle, Droplets } from "lucide-react";
import ConteinerWidgets from "../ConteinerWidgets/conteinerWidget";
import "./css-widgetsUmidade.css";
// import Grafico from "../../Grafico/Grafico";
import GraficoWidget from "../../Grafico/GraficoWidgets";
import type { Dispositivo, Topico } from "../../../types/Types";
import { useContext, useEffect, useState } from "react";
import { EnviarMesagen } from "../../../model/EnviarMesagen";
import api from "../../../Services/Api";
import { WebSocketContext } from "../../../context/WebSocket";

type comandos = {
  comando: any;
};

type payloadWidget = {
  dados: comandos;
  deviceId: string;
  topic: string;
};

export default function WidgetUmidade({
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
    id: "0001",
    icone: "Lightbulb",
    preview: preview,
  };

  const temaTemperatura = {
    titulo: "Temperatura",
    linha: "var(--var-widget-azul)",
    preenchimentoSuperior: "#2d90f47a",
    preenchimentoInferior: "#2d90f407",
    fundo: "transparent",
  };

  return (
    <ConteinerWidgets id={dadosDevice?.id?dadosDevice?.deviceId:""} preview={false} titulo={nome}>
      <div className="w">
        {" "}
        <div className="c-umi">
          <div className="c-icom">
            <Droplets className="icom-umi" />
          </div>

          <div className="v-umi">
            <h2 className="v-umi-valor">{valor} %</h2>
            <span className="v-umi-in">
              Faixa ideal: <span className="v-umi-id">40% - 80%</span>
            </span>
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

      <span className="t-status">Ultimas Atulização:{hora}</span>
    </ConteinerWidgets>
  );
}
