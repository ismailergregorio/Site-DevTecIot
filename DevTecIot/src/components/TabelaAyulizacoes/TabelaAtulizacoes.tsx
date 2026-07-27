import "./css-TabelaAtulizacoes.css";
import { toast } from "react-toastify";
import api from "../../Services/Api";
import { useEffect, useState } from "react";
import type { Arquivo } from "../../types/Types";

type ItenAtulizacao = {
  nome: string;
  tamanho: number;
  dataModificacao: number;
  status: string;
  url_download: string;
};

export default function TabelaAtulizacoes({
  dados = [],
  estado,
}: {
  estado?: (valor: boolean) => void;
  dados?: ItenAtulizacao[];
}) {
  async function baixarArquivos(nomeArquivo: string) {
    try {
      const resposta = await api.get(`/files/download/${nomeArquivo}`, {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(resposta.data);

      const link = document.createElement("a");
      link.href = url;
      link.download = nomeArquivo;

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error: any) {
      toast.error(`Erro ao tentar fazer o download ${error.response?.data.mensagem} ${error.status}`);
    }
  }
  async function deletarArquivo(nomeArquivo: string) {
    try {
      const aturizacao = window.confirm(
        `Deseja excluir este item (${nomeArquivo})?)`,
      );
      if (aturizacao) {
        estado(false);
        await api.delete(`/files/${nomeArquivo}`);
        estado(true);
        return;
      }
    } catch (error: any) {
      toast.error(
        `Erro ao tentar deletar ${error.response?.data.mensagem} ${error.status}`,
      );
    }
  }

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
    if (dados.length === 0) {
      BuscarArquivos();
    }
  }, []);

  return (
    <div className="tabela-container-horizontal">
      <table className="tabela-arquivos">
        <thead>
          <tr>
            <th>Nome Arquivo</th>
            <th>Data Criacao</th>
            <th>Tamanho Bytes</th>
            <th>Status</th>
            <th>URL Download</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {dados.length === 0 && listaDeArquivos.length === 0 ? (
            <tr>
              <td colSpan={6} className="sem-dados">
                Nenhum dado disponível
              </td>
            </tr>
          ) : (
            (dados?.length ? dados : listaDeArquivos).map((item, index) => (
              <tr key={index}>
                <td>{item.nome}</td>
                <td>{item.dataModificacao}</td>
                <td>{item.tamanho}</td>
                <td>{item.status}</td>
                <td>
                  <a
                    onClick={() => baixarArquivos(item.nome)}
                    target="_blank"
                    rel="noreferrer"
                    className="link-download"
                  >
                    Download
                  </a>
                </td>
                <td>
                  <button
                    className="btn-excluir"
                    onClick={() => deletarArquivo(item.nome)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
