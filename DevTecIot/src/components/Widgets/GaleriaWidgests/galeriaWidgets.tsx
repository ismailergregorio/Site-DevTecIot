import { useState } from "react";
import "./css-galeriaWidgets.css";
import { componetes, ListaWidget } from "./listaWidgets";
import type { DadosWidgets } from "../../../types/Types";

export default function GaleriaWidgets({
  setDados,
}: {
  setDados: React.Dispatch<React.SetStateAction<DadosWidgets|undefined>>;
}) {
  const [widges] = useState<DadosWidgets[]>(ListaWidget);
  const [widgestForm, setWidgestForm] = useState<DadosWidgets>();

  function selectDados(nome: string) {
    const dados = widges.find((w) => w.nome === nome);

    if (!dados) return;

    // Cria uma cópia para não alterar o objeto original da ListaWidget
    const widgetSelecionado: DadosWidgets = {
      ...dados,
      listaComandos: dados.listaComandos.map((item) => ({ ...item })),
    };

    setWidgestForm(widgetSelecionado);
    setDados(widgetSelecionado);
  }

  function ajustaTopcos(nome: string, valo: string) {
    if (!widgestForm) return;

    const novaLista = widgestForm.listaComandos.map((c) =>
      c.nome === nome ? { ...c, valor: valo } : c,
    );


    const widgetAtualizado: DadosWidgets = {
      ...widgestForm,
      listaComandos: novaLista,
    };

    setWidgestForm(widgetAtualizado);
    setDados(widgetAtualizado);
  }
  function ajusteDeNome(e: string) {
    if (!widgestForm) return;
    const widgetAtualizado: DadosWidgets = {
      ...widgestForm,
      nome: e,
    };

    setWidgestForm(widgetAtualizado);
  }

  return (
    <section className="gw">
      <div className="gw-conteiner gw-preview">
        <h2>Modelo Widget:</h2>

        <div className="gw-main">
          {widges.map((w) => {
            const Componente = componetes[w.tipo];

            return (
              <div
                key={w.nome}
                className={`wid ${
                  widgestForm?.nome === w.nome ? "widget-item-selected" : ""
                }`}
                onClick={() => selectDados(w.nome)}
              >
                {Componente && <Componente preview={true} />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="gw-conteiner gw-form">
        <h2>Configuração:</h2>

        <div className="gw-main">
          {widgestForm && (
            <div className="in">
              <label htmlFor="nome:" className="in-lb">
                Nome:
              </label>

              <input
                id="nome"
                type="text"
                className="in-imp"
                placeholder={`Digite Nome`}
                value={widgestForm?.nome ?? ""}
                onChange={(e) => ajusteDeNome(e.target.value)}
              />
            </div>
          )}
          {widgestForm && widgestForm.listaComandos.length > 0 ? (
            widgestForm.listaComandos.map((t, index) => (
              <div key={index} className="in">
                <label htmlFor={t.nome} className="in-lb">
                  {t.nome
                    .replace("topco", "Tópico ")
                    .replace(/([A-Z])/g, " $1")}
                  :
                </label>

                <input
                  id={t.nome}
                  type="text"
                  className="in-imp"
                  placeholder={`Digite ${t.nome}`}
                  value={widgestForm.listaComandos[index].valor ?? ""}
                  onChange={(e) => ajustaTopcos(t.nome, e.target.value)}
                />
              </div>
            ))
          ) : (
            <p>Selecione um widget.</p>
          )}
        </div>
      </div>
    </section>
  );
}
