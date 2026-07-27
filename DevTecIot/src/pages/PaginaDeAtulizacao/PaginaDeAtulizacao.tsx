import { Plus } from "lucide-react";
import Layout from "../../components/Layout/Layout";
import "./css-PaginaDeAtulizacao.css";
import { useEffect, useState } from "react";
import ModalDeInseriAtulisacao from "../../components/ModalDeInseriAtualizacao/ModalDeInseriAtulizacao";
import api from "../../Services/Api";
import { toast } from "react-toastify";
import TabelaAtulizacoes from "../../components/TabelaAyulizacoes/TabelaAtulizacoes";
import type { Arquivo } from "../../types/Types";

export default function PaginaDeAtulizacao() {
  const [modal, setModal] = useState<boolean>(false);
  const [atualizarEstado,setAtualizarEstado] =  useState<boolean>(false);

  const [listaDeArquivos, setListaDeArquivos] = useState<Arquivo[]>([]);

  async function BuscarArquivos() {
    try {
      const resposta = await api.get("/files");
      setListaDeArquivos(resposta.data);
    } catch (e: any) {
      toast.error(`Erro na busca: ${e.response?.data.mensagem} ${e.status}`);
    }
  }

  useEffect(() => {
    BuscarArquivos();
  }, [modal ,atualizarEstado]);

  return (
    <Layout title="Atulizações">
      <div className="add-atulizacao">
        <h2>Atualizações</h2>
        <button
          className="add-button-atulizacao"
          onClick={() => {
            setModal(true);
          }}
        >
          <Plus />
          Adicionar Atulização
        </button>
      </div>
      <section className="tabela-atulizacoes">
        {listaDeArquivos &&(
          <TabelaAtulizacoes dados={listaDeArquivos} estado={setAtualizarEstado}/>
        )}
      </section>
      {modal && (
        <div>
          <ModalDeInseriAtulisacao valorModal={setModal} />
        </div>
      )}
    </Layout>
  );
}
