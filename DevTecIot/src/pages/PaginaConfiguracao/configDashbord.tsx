import { useState, useEffect } from "react";
import Modal from "../../components/Modal/modal";
import api from "../../Services/Api";
import type { Dashboard } from "../../types/Types";
import { toast } from "react-toastify";

export default function ConfiguracaoDashbord() {
  const [stateModalDashbord, setStateModalDashbord] = useState<boolean>(false);

  const [nomeDashbord, setNomeDashbord] = useState<string>("");
  const [descricaoDashbord, setDescricaoDashbord] = useState<string>("");

  const [dashbords, setDashbords] = useState<Dashboard[]>([]);
  const [editarDashbordId, setEditarDashbordId] = useState<number | null>(null);

  function handleAdicionarDashbord() {
    setStateModalDashbord(true);
  }

  async function handleSalvarDashbord() {
    try {
      const response = await api.post("/dashboard", {
        nome: nomeDashbord,
        descricao: descricaoDashbord,
        widgets: [],
      });

      setDashbords((prevDashbords) => [...prevDashbords, response.data]);
    } catch (e:any) {
      console.error("Erro ao salvar dashbord:", e);
      toast.error(`Erro ao salvar dashbord. Por favor, tente novamente.${e.response?.data.mensagem} ${e.status}`);
    }
    setNomeDashbord("");
    setDescricaoDashbord("");
    setStateModalDashbord(false);
  }
  async function handleExcluirDashbord(id: number) {
    const dados = dashbords.find((d) => d.id === id);

    const autorizacao = window.confirm(
      `Tem certeza que deseja excluir o dashbord: ${dados?.nome}?`,
    );

    if (!autorizacao) {
      return;
    }

    try {
      await api.delete(`/dashboard/${id}`);
    } catch (e:any) {
      console.error("Erro ao excluir dashbord:", e);
      toast.error(`Erro ao excluir dashbord. Por favor, tente novamente.${e.response?.data.mensagem} ${e.status}`);
    }
    setDashbords((prevDashbords) => prevDashbords.filter((d) => d.id !== id));
  }

  async function handleEditarDashbord(id: number) {
    try {
      const response = await api.put(`/dashboard/${id}`, {
        id: id,
        nome: nomeDashbord,
        descricao: descricaoDashbord,
        widgets: [],
      });
      setDashbords((prevDashbords) =>
        prevDashbords.map((d) => (d.id === id ? response.data : d)),
      );
      setEditarDashbordId(null);
      setStateModalDashbord(false);
      
      setNomeDashbord("");
      setDescricaoDashbord("");
    } catch (e:any) {
      console.error("Erro ao editar dashbord:", e);
      toast.error(`Erro ao editar dashbord. Por favor, tente novamente.${e.response?.data.mensagem} ${e.status}`);
    }
  }
  useEffect(() => {
    if (editarDashbordId !== null) {
      const dashbordToEdit = dashbords.find((d) => d.id === editarDashbordId);

      setNomeDashbord(dashbordToEdit?.nome || "");
      setDescricaoDashbord(dashbordToEdit?.descricao || "");
      setStateModalDashbord(true);
    }
  }, [editarDashbordId]);

  async function getDasbords() {
    try {
      const response = await api.get("/dashboard/my-dashbord");
      setDashbords(response.data);
    } catch (e:any) {
      console.error("Erro ao buscar dashbords:", e);
      toast.error(`Erro ao buscar dashbords. Por favor, tente novamente.${e.response?.data.mensagem} ${e.status}`);
    }
  }

  useEffect(() => {
    getDasbords();
  }, []);

  return (
    <section className="config-header">
      <div className="h-config c-dashbord">
        <h2>Configurar Dashbord:</h2>
        <button
          className="adicionar-dashbord"
          onClick={() => handleAdicionarDashbord()}
        >
          Adicionar
        </button>
      </div>
      <div className="Lista-dashbord">
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Nome</th>
              <th>Descrição</th>
              <th>Opçoes</th>
            </tr>
          </thead>
          <tbody>
            {dashbords && dashbords.length ? (
              dashbords.map((d, index) => (
                <tr key={index}>
                  <td>{index}</td>
                  <td>{d.nome}</td>
                  <td>{d.descricao}</td>
                  <td className="acoes">
                    <button onClick={() => setEditarDashbordId(d.id)}>
                      Editar
                    </button>
                    <button
                      className="button-desativadoAtivo"
                      onClick={() => handleExcluirDashbord(d.id)}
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
      {stateModalDashbord && (
        <Modal isOpen={stateModalDashbord}>
          <div className="modal-dashbord">
            <h1>Criar Dashbord</h1>
            <div className="form-dashbord">
              <label htmlFor="nome-dashbord">Nome do Dashbord:</label>
              <input
                type="text"
                placeholder="Nome do Dashbord"
                value={nomeDashbord}
                onChange={(v) => setNomeDashbord(v.target.value)}
              />
              <label htmlFor="descricao-dashbord">Descrição:</label>
              <input
                type="text"
                placeholder="Descrição do Dashbord"
                value={descricaoDashbord}
                onChange={(v) => setDescricaoDashbord(v.target.value)}
              />
            </div>
            <div className="button-modal">
              <button
                className="button-dash button-ativadoAtivo"
                onClick={() =>
                  !editarDashbordId
                    ? handleSalvarDashbord()
                    : handleEditarDashbord(editarDashbordId)
                }
              >
                Salvar
              </button>
              <button
                className="button-dash"
                onClick={() => setStateModalDashbord(false)}
              >
                Cancelar
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
