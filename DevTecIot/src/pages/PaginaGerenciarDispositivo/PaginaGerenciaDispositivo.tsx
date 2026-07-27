import { Cpu, HardDrive, RefreshCw, Settings, Trash2 } from "lucide-react";
import ComponenteConfiguracao from "../../components/ComponeteConfiguracao/ComponenteConfiguracao";
import Gauge from "../../components/Gauge/Gauge";
import Grafico from "../../components/Grafico/Grafico";
import GraficoParaCard from "../../components/GraficoParaCard/GraficoParaCard";
import Layout from "../../components/Layout/Layout";
import type { Mensagem } from "../../types/Types";
import "./css-PaginaGerenciaDispositivo.css";
import { useContext, useEffect, useState } from "react";
import ModalAtulizacao from "../../components/modalAtulizacao/modalAtulizacao";
import { useNavigate, useParams } from "react-router-dom";
import { WebSocketContext } from "../../context/WebSocket";
import api from "../../Services/Api";
import { toast } from "react-toastify";
import { EnviarMesagen } from "../../model/EnviarMesagen";
import ModalConfigWidgets, {
  type Device,
} from "../../components/modalConfiguracaoDevice/modalConfigWidgets";

type ConfiguracoesType = {
  mqtt: Mensagem | null;
  wifi: Mensagem | null;
  health1: Mensagem | null;
  health2: Mensagem | null;
  telemetry: Mensagem | null;
};

export default function PaginaGerenciaDispositivo() {
  const navigate = useNavigate();
  const { deviceId } = useParams();
  const ws = useContext(WebSocketContext);
  const [dadosDeCadastro, setDadosDeCadastro] = useState<Device | null>(null);

  const [configuracoes, setConfiguracoes] = useState<ConfiguracoesType>({
    mqtt: null,
    wifi: null,
    health1: null,
    health2: null,
    telemetry: null,
  });

  const [modal, setModal] = useState(false);
  const [modalWidgets, setModalWidgets] = useState(false);

  async function getDevice() {
    try {
      const resposta = await api.get(`/device/${deviceId}`);
      setDadosDeCadastro(resposta.data);
    } catch (e: any) {
      toast.error(`Dispositivo não esta cadastrado ${e.response?.data.mensagem} ${e.status}`);
      navigate("/dispositivos");
    }
  }
  useEffect(() => {
    if (ws?.conectado) {
      EnviarMesagen(ws.client, {
        topic: `${deviceId}/statusB`,
        dados: { status: true },
      });
      EnviarMesagen(ws.client, {
        topic: `${deviceId}/health1`,
        dados: { status: true },
      });
      EnviarMesagen(ws.client, {
        topic: `${deviceId}/health2`,
        dados: { status: true },
      });
      EnviarMesagen(ws.client, {
        topic: `${deviceId}/mqtt`,
        dados: { status: true },
      });
      EnviarMesagen(ws.client, {
        topic: `${deviceId}/wifi`,
        dados: { status: true },
      });
    }
    getDevice();
  }, [deviceId, ws?.conectado]);

  useEffect(() => {
    // if (!dadosDeCadastro) return;

    if (!ws?.mensagens?.length || !deviceId) return;

    const ultima = ws.mensagens[ws.mensagens.length - 1];
    const topic = ultima?.payload?.topic;

    if (!topic || !topic.includes(`iot/${deviceId}`)) return;

    const tipo = topic.split("/").pop();

    setConfiguracoes((prev) => ({
      ...prev,
      [tipo as keyof ConfiguracoesType]: ultima,
    }));
  }, [ws?.mensagens, deviceId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getDevice();
  }, [modalWidgets]);

  const listaConfiguracoes = Object.values(configuracoes).filter(
    Boolean,
  ) as Mensagem[];

  async function deletarDevice() {
    try {
      const autorization = window.confirm(
        `Deseja realmente deletar este dispositivo ${deviceId}?`,
      );
      if (autorization) {
        await api.delete(`/device/${deviceId}`);
        navigate("/dispositivos");
      }
    } catch (e: any) {
      toast.error(`Erro ao deletar o dipositivo,${e.response?.data.mensagem} ${e.status}`);
    }
  }

  return (
    <Layout title="Gerenciar Dispositivo">
      <div className="add-dispositivo">
        <h2>Gerenciar Dispositivo</h2>
        <div className="butons-heder">
          <button className="button-ativadoAtivo" onClick={() => setModalWidgets(true)}>
            <Settings /> Widgets
          </button>
          <button onClick={() => setModal(true)}>
            <RefreshCw /> Atualizar
          </button>
          <button
            className="button-desativadoAtivo"
            onClick={() => deletarDevice()}
          >
            <Trash2 /> Deletar
          </button>
        </div>
      </div>

      {modal && (
        <ModalAtulizacao setControleModal={setModal} device={dadosDeCadastro} />
      )}

      {modalWidgets && (
        <ModalConfigWidgets
          setControleModal={setModalWidgets}
          device={dadosDeCadastro}
        />
      )}

      <section className="device">
        <div className="config">
          {dadosDeCadastro && (
            <div className="componente-configuracao">
              <h2>Dados dos Dispositivo</h2>
              <div>
                <strong>DeviceId:</strong> {dadosDeCadastro.deviceId}
              </div>
              <div>
                <strong>Nome:</strong> {dadosDeCadastro.nome}
              </div>
              <div>
                <strong>Descrição:</strong> {dadosDeCadastro.descricao}
              </div>
            </div>
          )}

          <div className="mostradores">
            <div className="conteiner-medidor">
              <div className="medidor">
                <Gauge
                  valor={parseInt(
                    (configuracoes.health1 as any)?.payload.dados.memory
                      .heapUsed || 0,
                  )}
                  inMax={parseInt(
                    (configuracoes.health1 as any)?.payload.dados.memory
                      .heapTotal || 0,
                  )}
                  icon={<Cpu />}
                  titulo="RAM"
                />
              </div>
              <div className="medidor">
                <Gauge
                  valor={parseInt(
                    (configuracoes.health2 as any)?.payload.dados.flash.used ||
                      0,
                  )}
                  inMax={parseInt(
                    (configuracoes.health2 as any)?.payload.dados.flash.total ||
                      0,
                  )}
                  icon={<HardDrive />}
                  titulo="CPU"
                />
              </div>
            </div>

            <div className="grafico">
              <Grafico />
            </div>
          </div>

          {listaConfiguracoes.map((mensagem, index) => (
            <ComponenteConfiguracao key={index} mensagem={mensagem} />
          ))}
        </div>

        <div className="logs">
          <GraficoParaCard deviceId={deviceId} mostraEnvioComando={true} />
        </div>
      </section>
    </Layout>
  );
}
