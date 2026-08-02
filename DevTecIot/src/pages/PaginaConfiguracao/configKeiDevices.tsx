import { useState, useEffect } from "react";
import Modal from "../../components/Modal/modal";
import api from "../../Services/Api";
import type { Dashboard, Dispositivo, KeyApi } from "../../types/Types";
import { toast } from "react-toastify";

export default function ConfiguracaoKeyDevice() {
  const [modalOpen, setModalOpen] = useState(false);

  const [devices, setDevices] = useState<Dispositivo[]>([]);
  const [deviceSelecionado, setDeviceSelecionado] = useState<string>("");
  const [nomeKey, setNomeKey] = useState<string>("");

  const [keyApi, setKeyApi] = useState<KeyApi[]>([]);

  async function BuscarDispositivos() {
    console.log("Buscando dispositivos...");
    try {
      const resposta = await api.get<Dispositivo[]>("/device/devices");
      setDevices(resposta.data);
    } catch (error) {
      toast.error("Erro ao buscar dispositivos");
    }
  }

  async function AdicionarKeyAPI(nome: string, deviceId: string) {
    try {
      const reposts = await api.post("/api/key-devices", {
        name: nome,
        deviceId: deviceId,
      });
      toast.success("Key API adicionada com sucesso");
      setModalOpen(!modalOpen);
    } catch (e: any) {
      toast.error(
        `Erro ao adicionar Key API${e.response?.data.mensagem} ${e.status}`,
      );
    }
  }

  async function BuscarKeyAPI() {
    try {
      const resposta = await api.get<KeyApi[]>("/api/key-devices");
      setKeyApi(resposta.data);
      console.log(resposta.data);
    } catch (e: any) {
      toast.error("Erro ao buscar Key API");
    }
  }
  useEffect(() => {
    if (modalOpen) {
      BuscarDispositivos();
    }
  }, [modalOpen]);

  useEffect(() => {
    BuscarKeyAPI();
    console.log("Buscando Key API...");
  }, [modalOpen]);

  return (
    <section className="config-header">
      <div className="h-config c-dashbord">
        <h2>Configurar Key API:</h2>
        <button
          className="adicionar-Chave key"
          onClick={() => setModalOpen(!modalOpen)}
        >
          Adicionar
        </button>
      </div>
      <Modal isOpen={modalOpen}>
        <div>
          <h2>Adicionar Key API</h2>
          <label htmlFor="nome">Nome:</label>
          <input
            type="text"
            id="nome"
            name="nome"
            onChange={(e) => setNomeKey(e.target.value)}
          />
          <label htmlFor="dispositivo">Dispositivo:</label>
          <select
            id="dispositivo"
            name="dispositivo"
            onChange={(e) => setDeviceSelecionado(e.target.value)}
          >
            <option value="">Selecione um dispositivo</option>
            {devices.map((device) => (
              <option key={device.id} value={device.deviceId}>
                {device.nome}
              </option>
            ))}
          </select>
          <button
            className="adicionar-Chave key"
            onClick={() => AdicionarKeyAPI(nomeKey, deviceSelecionado)}
          >
            Adicionar
          </button>
          <button
            className="adicionar-Chave key"
            onClick={() => setModalOpen(false)}
          >
            Cancelar
          </button>
        </div>
      </Modal>
      <div className="Lista-dashbord">
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Nome</th>
              <th>Chave</th>
              <th>Dispositivo ID</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {keyApi && keyApi.length ? (
              keyApi.map((k, index) => (
                <tr key={index}>
                  <td>{index}</td>
                  <td>{k.name}</td>
                  <td>{k.key}</td>
                  <td>{k.deviceId}</td>
                  <td>{k.status?"Ativo":"Desativado"}</td>
                  <td className="acoes">
                    <button >
                      Editar
                    </button>
                    <button
                      className="button-desativadoAtivo"
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <td colSpan={4} className="span-info">
                Sem dashbord
              </td>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
