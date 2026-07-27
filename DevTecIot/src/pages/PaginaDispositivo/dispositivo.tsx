/* eslint-disable @typescript-eslint/no-explicit-any */
import "./css-page-dispositivo.css";

import { useContext, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "react-toastify";

import Layout from "../../components/Layout/Layout";
import CardDispositivo from "../../components/CardDispositivo/cardDispositivo";
import CardDispositivoNaoEncotrado from "../../components/CardDispositivoNaoEncotrado/cardDispositivoNaoEncotrado";
import ModalAdicionarDispositivo from "../../components/ModalAdiconarDispositivo/ModalAdicionarDispositivo";

import { WebSocketContext } from "../../context/WebSocket";
import { EnviarMesagen } from "../../model/EnviarMesagen";

import type { Mensagem, Dispositivo } from "../../types/Types";
import api from "../../Services/Api";

export default function Dispositivo() {
  // Estado de UI
  const [estadoDeBusca, setEstadoDeBusca] = useState<boolean>(false);
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);
  const [dadosDispositivo, setDadosDispositivo] = useState<Dispositivo | null>(
    null,
  );
  const [devices, setDevices] = useState<Dispositivo[] | null>(null);
  const [dispositivos, setDispositivos] = useState<Mensagem[]>([]);
  const [dvJaAdcionado, setDvJaAdcionado] = useState<String[]>([]);

  const [status, setStatus] = useState<Boolean>(false);
  const [segundos, setSegundos] = useState(0);

  function verificaDevicesEncontrado() {
    setStatus(true);

    let contador = 0;

    const interval = setInterval(() => {
      contador++;

      setSegundos(contador);

      if (contador >= 30) {
        clearInterval(interval);
        setStatus(false);
      }
    }, 1000);
  }

  // Contexto do WebSocket (pode ser null)
  const ws = useContext(WebSocketContext); // contém: client, mensagens, conectado, etc.

  // Função acionada pelo botão para pedir busca de dispositivos via WebSocket
  function buscarDispositivos() {
    setDispositivos([]);
    if (estadoDeBusca) {
      setEstadoDeBusca(false);
      return;
    }

    if (ws?.conectado) {
      // usa o client STOMP presente no contexto para enviar a mensagem
      EnviarMesagen(ws.client, {
        topic: "devices/search",
        dados: { buscarDispositivos: true },
      });
      // verificaDevicesEncontrado();
      setEstadoDeBusca(true);
      return;
    }

    toast.error("WebSocket não conectado. Não é possível buscar dispositivos.");
    setEstadoDeBusca(false);
  }

  useEffect(() => {
    const ultima = ws?.mensagens?.[ws.mensagens.length - 1];

    if (!ultima?.payload?.topic?.includes("/busca")) return;

    setDispositivos((prev) => [...prev, ultima]);

    const salvos = devices?.map((d) => d.deviceId);

    setDvJaAdcionado(salvos ?? []);
  }, [ws?.mensagens]);

  // Prepara dados do dispositivo para confirmação/adicionar
  function confirmarAdicao(payload: {
    nome: string;
    // ip: string;
    id: string;
    deviceId: string;
    descricao: string;
    placa:string
  }) {
    const { nome, id, deviceId, descricao,placa } = payload;
    setDadosDispositivo({ nome, id, deviceId, descricao,placa });
  }

  async function BuscarDispositivo() {
    try {
      const dispositivo = await api.get("/device/devices");
      setDevices(dispositivo.data);
      // toast.success("Dispositivo Adcionado com susseso!")
    } catch (e: any) {
      toast.error(
        `Erro Na Busca dos dispositivos: ${e.response?.data.mensagem} ${e.status}`,
      );
    }
  }
  useEffect(() => {
    BuscarDispositivo();
    setEstadoDeBusca(false);
  }, [mostrarConfirmacao]);

  useEffect(() => {
    if (estadoDeBusca) {
      verificaDevicesEncontrado();
    }
  }, [estadoDeBusca]);

  return (
    <Layout title="Dispositivos">
      {/* Header / Ação */}
      <div className="add-dispositivo">
        <h2>Dispositivos</h2>
        <button className="add-button" onClick={buscarDispositivos}>
          <Plus />
          Adicionar Dispositivo
        </button>
      </div>

      {/* Lista de dispositivos encontrados pela busca */}
      {estadoDeBusca && (
        <div className="dispositivo-nao-adicionado">
          {dispositivos && dispositivos.length > 0 ? (
            dispositivos.map((mensagem: any, index: number) => {
              const dados = mensagem?.payload?.dados ?? {};
              const status = dvJaAdcionado.some((dv) =>
                dv.includes(dados.deviceId),
              );
              return (
                <CardDispositivoNaoEncotrado
                  key={index}
                  nome={dados.nome}
                  ip={dados.ip}
                  id={dados.id}
                  deviceId={dados.deviceId}
                  descricao={dados.descricao}
                  jaEncotardo={status}
                >
                  <button
                    className={`btn add ${status ? "button-ativado" : "button-ativadoAtivo"}`}
                    key={index}
                    onClick={() => {
                      setMostrarConfirmacao(true);
                      confirmarAdicao({
                        nome: dados.nome,
                        // ip: dados.ip,
                        id: dados.id,
                        deviceId: dados.deviceId,
                        descricao: dados.descricao,
                        placa:dados.placa
                      });
                    }}
                  >
                    Adicionar
                  </button>

                  <button className="btn delete button-desativado">
                    Deletar
                  </button>
                </CardDispositivoNaoEncotrado>
              );
            })
          ) : status ? (
            <p>Time: {segundos} segundos: Procurando dispositivos...</p>
          ) : (
            <p>Dispositivos não encontardo</p>
          )}
        </div>
      )}

      {/* Modal de confirmação para adicionar dispositivo */}
      {mostrarConfirmacao && (
        
        <div className="overlay">
          <ModalAdicionarDispositivo
            dispositivo={{
              nome: dadosDispositivo?.nome || "",
              // ip: dadosDispositivo?.ip || "",
              id: dadosDispositivo?.id || "",
              deviceId: dadosDispositivo?.deviceId || "",
              descricao: dadosDispositivo?.descricao || "",
              placa:dadosDispositivo?.placa || ""
            }}
            confirmacao={setMostrarConfirmacao}
          />
          {/* <h1>Teste</h1> */}
        </div>
      )}

      {/* Lista fixa de cartões */}
      {devices && devices.length > 0 ? (
        <div className="dispositivo-list">
          {devices.map((d: Dispositivo, index: number) => (
            <CardDispositivo key={index} device={d} />
          ))}
        </div>
      ) : (
        <div className="dispositivo-list">
          <p>Nenhun dipositivo foi salvo</p>
        </div>
      )}
    </Layout>
  );
}
