import { toast } from "react-toastify";
import api from "../../Services/Api";
import "./css-ModalDeInseriAtulisacao.css";
import { useState } from "react";

export default function ModalDeInserirAtualizacao({
  valorModal,
}: {
  valorModal: (valor: boolean) => void;
}) {
  const [arquivo, setArquivo] = useState<File | null>(null);

  function handleSelecionarArquivo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setArquivo(file);
    }
  }

  function formatarTamanho(bytes: number) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  async function enviarArquivo(file: File) {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await api.post(
        "/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      toast.success(`Arquivo enviado com sucesso: ${response.data}`);
      valorModal(false);
    } catch (error: any) {
      toast.error(`Erro: ${error.response?.data || error.message}`);
    }
  }

  return (
    <section className="overlay">
      <div className="modal-inserir-atualizacao">
        <h1>Adicionar Atualização:</h1>

        <div className="selecao-arquivos">
          <h2>Selecionar Arquivo:</h2>

          <div className="area-selecao">
            <input type="file" onChange={handleSelecionarArquivo} />
          </div>

          {arquivo && (
            <div className="info-arquivo">
              <p>
                <strong>Nome:</strong> {arquivo.name}
              </p>
              <p>
                <strong>Tamanho:</strong> {formatarTamanho(arquivo.size)}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="modal-inserir-botao">
        <button onClick={() => enviarArquivo(arquivo)}>
          Inserir Atualização
        </button>
        <button onClick={() => valorModal(false)}>Cancelar</button>
      </div>
    </section>
  );
}
