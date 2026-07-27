import { useEffect, useState } from "react";
import "./css-TabelaUsuarios.css";
import api from "../../Services/Api";
import type { User, UserMaster } from "../../types/Types";
import { toast } from "react-toastify";

interface Props {
  update: boolean;
  usuario: User;
  setUpdate: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function TabelaUsuarios({ update, usuario, setUpdate }: Props) {
  const [usuarios, setUsuarios] = useState<UserMaster[]>([]);

  useEffect(() => {
    async function carregarUsuarios() {
      try {
        const resposta = await api.get<UserMaster[]>("/user");
        setUsuarios(resposta.data);
      } catch (error) {
        console.error("Erro ao carregar usuários:", error);
      }
    }

    carregarUsuarios();
  }, [update]);

  async function deletarUsuario(id: number) {
    const confirmar = window.confirm(
      "Tem certeza que deseja excluir este usuário?",
    );

    if (!confirmar) {
      return;
    }

    try {
      await api.delete(`/user/${id}`);
      toast.success("Usuário excluído com sucesso.");
      setUpdate((valorAnterior) => !valorAnterior);
    } catch (e: any) {
      toast.error(`Erro ao deletar: ${e.response?.data.mensagem} ${e.status}`);
    }
  }

  return (
    <section className="usuarios-cadastrados">
      <div className="tabela-scroll">
        <h2>Usuários Cadastrados</h2>

        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Nome</th>
              <th>Email</th>
              <th>Perfil</th>
              <th>Status</th>
              <th>Telefone</th>
              <th>Role</th>
              <th>Acão</th>
            </tr>
          </thead>

          <tbody>
            {usuarios &&
              usuarios.map((u, index) => {
                if (u.email !== usuario.email)
                  return (
                    <tr key={index}>
                      <td>{u.id}</td>
                      <td>{u.nome}</td>
                      <td>{u.sobrenome}</td>
                      <td>{u.email}</td>
                      <td>{u.status ? "Ativado" : "Desativado"}</td>
                      <td>{u.telefone}</td>
                      <td>{u.roles}</td>
                      <td className="acoes">
                        <button>Editar</button>
                        <button
                          className="button-desativadoAtivo"
                          onClick={() => deletarUsuario(u.id)}
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  );
              })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
