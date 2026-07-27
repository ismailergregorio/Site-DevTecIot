import "./css-tabelaDeAtulizacoes.css";
import { useEffect, useState } from "react";
import type { Arquivo } from "../../types/Types";
import api from "../../Services/Api";

export default function TabelaAtulizacoesHome() {
  const [listaArquivos, setListaArquivos] = useState<Arquivo[]>([]);

  useEffect(() => {
    async function buscarDados() {
      try {
        const resposta = await api.get("/files");
        setListaArquivos(resposta.data);
      } catch (e: any) {
        console.error(e);
      }
    }

    buscarDados();
  }, []);

  return (
    <div className="home-tabela-container">
      <table className="home-tabela">
        <thead>
          <tr>
            <th>Id</th>
            <th>Nome</th>
            <th>Tamanho</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {listaArquivos.map((arquivo, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>
                {arquivo.nome.length > 20
                  ? arquivo.nome.substring(0, 20) + "..."
                  : arquivo.nome}
              </td>
              <td>{arquivo.tamanho}</td>
              <td>
                <span className="status-online">Online</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
