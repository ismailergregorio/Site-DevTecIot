import { toast } from "react-toastify";
import api from "../../Services/Api";
import "./css-modalAtulizacao.css";
import { useContext, useEffect, useState } from "react";
import { EnviarMesagen } from "../../model/EnviarMesagen";
import { WebSocketContext } from "../../context/WebSocket";
type DadosDevice = {
  deviceId: string;
  nome: string;
  descricao: string;
};

type DadosArquivos = {
  nome: string;
  tamanho: number;
  dataModificacao: number;
};

export default function ModalAtualizacao({
  setControleModal,
  device,
}: {
  setControleModal: (confirmar: boolean) => void;
  device?: DadosDevice | null;
}) {
  const ws = useContext(WebSocketContext);
  const [valor, setValor] = useState<string>("");
  const [listaArquivos, setListaArquivos] = useState<DadosArquivos[]>([]);
  const [arquivoSelecionado, setArquivoSelecionado] = useState<string>();

  async function getArquivos() {
    try {
      const resposta = await api.get("/files");

      setListaArquivos(resposta.data);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(`Erro na busca dos arquivos: ${error.response?.data.mensagem} ${error.status}`);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getArquivos();
  }, []);

  function UpdateDevice() {

    const dados = {
      deviceId: device?.deviceId,
      url: arquivoSelecionado,
      versao: "Teste",
    }
    if (ws?.conectado) {
      EnviarMesagen(ws.client || null, { topic: `${device?.deviceId}/update`, dados: { dados } });
    }
  }

  return (
    <section className="overlay">
      <div className="modal-atualizacao-container">
        <div className="modal-atualizacao-header">
          <h2>Atualizar</h2>
        </div>

        <div className="modal-atualizacao-body">
          <strong>Nome: {device?.nome}</strong>
          <strong>Device ID: {device?.deviceId}</strong>
          <strong>Descrição: {device?.descricao}</strong>
        </div>

        <div className="modal-atualizacao-lista-de-arquivos">
          <h2>Atualizações</h2>

          <div className="lista-arquivos">
            <select value={valor} onChange={(e) => { setValor(e.target.value); setArquivoSelecionado(e.target.value) }}>
              <option value="">Selecione...</option>

              {listaArquivos.map((item, index) => (
                <option key={index} value={item.nome}
                >
                  {`${item.nome} | ${(item.tamanho / 1024).toFixed(0)} KB`}
                </option>
              ))}
            </select>
            <strong>Item:</strong> {valor ? valor : "Nenhum"}
          </div>

          <div className="modal-atualizacao-button">
            <button onClick={() => UpdateDevice()}>Atualizar</button>
            <button
              onClick={() => {
                setControleModal(false);
              }}
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
