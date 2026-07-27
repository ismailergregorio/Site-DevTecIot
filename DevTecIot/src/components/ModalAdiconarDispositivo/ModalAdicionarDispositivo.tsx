import "./css-modalAdicionarDispositivo.css";
import type {
  CriarDispositivo,
  ModalAdicionarDispositivo,
} from "../../types/Types";
import { toast } from "react-toastify";
import api from "../../Services/Api";
export default function ModalAdicionarDispositivo({
  dispositivo,
  confirmacao,
}: ModalAdicionarDispositivo) {
  async function createDispositivo() {
    const dados = {
      nome: dispositivo.nome,
      deviceId: dispositivo.deviceId,
      descricao: dispositivo.descricao,
      placa: dispositivo.placa
    };
    try {
      const dispositivo = await api.post("/device", dados);
      toast.success("Dispositivo Adcionado com susseso!");
      confirmacao(false);
    } catch (e: any) {
      toast.error(`${e.response?.data.mensagem} ${e.status}`);
    }
  }

  return (
    <div className="modal-add">
      <h1>Confirme a Adição do Dispositivo:</h1>
      <h2>Nome do Dispositivo:{dispositivo.nome}</h2>
      {/* <h2>IP do Dispositivo:{dispositivo.ip}</h2> */}
      <h2>ID do Dispositivo:{dispositivo.id}</h2>
      <h2>Device ID do Dispositivo:{dispositivo.deviceId}</h2>
      <h2>Descrição do Dispositivo:{dispositivo.descricao}</h2>
      <h2>Placa do Dispositivo:{dispositivo.placa}</h2>
      <div className="buttons">
        <button
          className="btn confirm button-ativadoAtivo"
          onClick={() => {
            createDispositivo();
          }}
        >
          Confirmar
        </button>

        <button
          className="btn cancel button-desativadoAtivo"
          onClick={() => confirmacao(false)}
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
