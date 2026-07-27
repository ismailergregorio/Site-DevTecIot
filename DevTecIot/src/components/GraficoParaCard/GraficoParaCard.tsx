import { useContext, useEffect, useState } from "react";
import "./css-graficoParaCard.css";
import { Database, Radio, Wifi } from "lucide-react";
import { WebSocketContext } from "../../context/WebSocket";
import { EnviarMesagen } from "../../model/EnviarMesagen";
import api from "../../Services/Api";
import { toast } from "react-toastify";

type Mensagem = {
  deviceId: string;
  payload: { deviceId: string; topic: string; dados: Dados };
};

type Dados = {
  wifi: valor;
};

type valor = {
  ip: string;
};

export default function GraficoParaCard({
  deviceId="",
  mostraEnvioComando = false,
}: {
  deviceId?: string;
  mostraEnvioComando?: boolean;
}) {
  const ws = useContext(WebSocketContext);

  const [dataBaseConection, setDataBaseConection] = useState<boolean>(false);
  const [mqttConection, setMqttConection] = useState<boolean>(false);
  const [wifConection, serWifiConection] = useState<boolean>(false);

  const [mensagens, setMensagens] = useState<Mensagem[]>([]);

  const [topico, setTopico] = useState("");
  const [comando, setComando] = useState("");

  const topcoSelecionado = `${deviceId}/${topico.replace(/\//g, "").trim()}`;

  async function enviarComando() {
    if (!ws?.conectado) return;
    console.log(topcoSelecionado);
    EnviarMesagen(ws.client, {
      topic: topcoSelecionado,
      dados: {
        comando: comando,
      },
    });
  }

  function verficaStatus(ultima: Mensagem) {
    if (ultima?.payload?.topic?.includes(`/${deviceId}/mqtt`)) {
      const valor = ultima?.payload;

      if (ultima?.payload) {
        return setMqttConection(true);
      }
      setMqttConection(false);
    }

    if (ultima?.payload?.topic?.includes(`/${deviceId}/wifi`)) {
      const valor = ultima?.payload;
      if (valor.dados?.wifi?.ip === "") {
        return serWifiConection(false);
      }
      serWifiConection(true);
    }
  }

  async function getMensagensDb() {
    if (deviceId) {
      try {
        const resposta = await api.get(`/mensagem/${deviceId}`);
        setMensagens(resposta.data);
        setDataBaseConection(true);
      } catch (e: any) {
        toast.error(`Erro na Busca dos dados salvos, ${e.response?.data.mensagem} ${e.status}.`);
      }
    } else {
      try {
        const resposta = await api.get(`/mensagem/all`);
        setMensagens(resposta.data);
        setDataBaseConection(true);
      } catch (e: any) {
        toast.error(`Erro na Busca dos dados salvos, ${e.response?.data.mensagem} ${e.status}`);
      }
    }
  }
  useEffect(() => {
    if (ws?.conectado) {
      getMensagensDb();
    }
  }, [ws?.conectado]);

  useEffect(() => {
    const mensagens = ws?.mensagens ?? [];
    const ultima:any = mensagens[mensagens.length - 1];

    if (!dataBaseConection || !ultima) return;

    if (deviceId && !ultima.payload?.topic?.includes(deviceId)) {
      return;
    }

    verficaStatus(ultima);
    getMensagensDb();
  }, [ws?.mensagens, deviceId, dataBaseConection]);

  return (
    <div className="comand">
      {mostraEnvioComando && (
        <div className="enviaComando">
          <label htmlFor="topico">Tópico MQTT</label>

          <input
            id="topico"
            type="text"
            placeholder="Ex: dispositivo/001/comando"
            value={topico}
            onChange={(e) => setTopico(e.target.value)}
          />

          <label htmlFor="comando">Comando</label>

          <div className="enviaComando-input-group">
            <input
              id="comando"
              type="text"
              placeholder="Digite o comando..."
              value={comando}
              onChange={(e) => setComando(e.target.value)}
            />

            <button type="button" onClick={enviarComando}>
              Enviar
            </button>
          </div>
        </div>
      )}
      <div className="card-grafico">
        <div className="header-grafico">
          <h4>Gráfico de Consumo</h4>
          <div className="status">
            <Database
              className={`icon ${dataBaseConection ? "ativadoAtivo" : "desativadoAtivo"}`}
            />
            <Radio
              className={`icon ${mqttConection ? "ativadoAtivo" : "desativadoAtivo"}`}
            />
            <Wifi
              className={`icon ${wifConection ? "ativadoAtivo" : "desativadoAtivo"}`}
            />
          </div>
        </div>
        {mensagens && (
          <div className="logs-c">
            {mensagens.map((m, index) => (
              <p key={index}>
                <strong>{JSON.stringify(m.payload.topic)}</strong>
                <br></br>
                {JSON.stringify(m.payload.dados)}
                <br></br>
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
