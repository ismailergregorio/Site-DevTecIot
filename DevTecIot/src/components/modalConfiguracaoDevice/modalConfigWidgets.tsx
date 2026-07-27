import "./css-modalConfigWidgets.css";
import { useEffect, useState } from "react";
import { RefreshCw, Save, Trash2, X } from "lucide-react";
import GaleriaWidgets from "../Widgets/GaleriaWidgests/galeriaWidgets";
import type { DadosWidgets, Dashboard, Dispositivo } from "../../types/Types";
import api from "../../Services/Api";
import { toast } from "react-toastify";
import { componetes } from "../Widgets/GaleriaWidgests/listaWidgets";

export interface Topico {
  nome: string;
  valor: string;
}

export interface Dashbord {
  id: number;
  nome: string;
  descricao: string;
}

export interface Widget {
  id: number;
  titulo: string;
  tipo: string;
  x: string;
  y: string;
  w: string;
  h: string;
  ordem: string;
  device:Dispositivo[]
  dashbord: Dashbord;
  topicos: Topico[];
}

export interface Device {
  id: number;
  deviceId: string;
  nome: string;
  descricao: string;
  placa: string;
  widgets: Widget[];
}

export default function ModalConfigWidgets({
  device,
  setControleModal,
}: {
  device?: Device|null;
  setControleModal: (value: boolean) => void;
}) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selecionado, setSelecionado] = useState<DadosWidgets>();

  const [dashboards, setDashboards] = useState<Dashboard[]>([]);
  const [dashbordSelecionado, setDashbordSelecionado] = useState<Dashboard>();

  async function buscarDashboards() {
    try {
      const respose = await api.get("/dashboard/my-dashbord");
      setDashboards(respose.data);
    } catch (e:any) {
      console.error("Erro ao buscar dashboards:", e);
      toast.error(
        `Erro ao buscar dashboards. Por favor, tente novamente mais tarde.${e.response?.data.mensagem} ${e.status}`,
      );
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    buscarDashboards();
  }, []);

  async function salvarConfiguracao() {
    if (widgetUpdateFormi) {
      try {
        await api.put(`/widget/${widgetUpdateFormi.id}`, widgetUpdateFormi);

        toast.success("Widget Atulizado com sucesso!");

        setSelecionado(undefined);
        setDashbordSelecionado(undefined);

        setControleModal(false);
        return;
      } catch (e:any) {
        console.error(e);
        toast.error(`Erro ao salvar o widget ${e.response?.data.mensagem} ${e.status}.`);
      }
      return;
    }

    if (!device?.deviceId) {
      toast.warning("Nenhum dispositivo foi selecionado.");
      return;
    }

    if (!dashbordSelecionado) {
      toast.warning("Selecione um dashboard.");
      return;
    }

    if (!selecionado) {
      toast.warning("Selecione um widget.");
      return;
    }

    if (!selecionado.listaComandos || selecionado.listaComandos.length === 0) {
      toast.warning("Configure pelo menos um tópico para o widget.");
      return;
    }

    // Verifica se algum tópico está vazio
    const topicoVazio = selecionado.listaComandos.some((t) => {
      const valor = Object.values(t)[0];
      return !valor || valor.trim() === "";
    });

    if (topicoVazio) {
      toast.warning("Preencha todos os tópicos do widget.");
      return;
    }

    const dados = {
      idDevice: device.deviceId,
      idDashbord: dashbordSelecionado.id,
      titulo: selecionado.nome,
      tipo: selecionado.tipo,
      x: selecionado.posicoes.x,
      y: selecionado.posicoes.y,
      w: selecionado.posicoes.w,
      h: selecionado.posicoes.h,
      ordem: "string",
      topicos: selecionado.listaComandos,
    };

    try {
      await api.post("/widget", dados);
      toast.success("Widget cadastrado com sucesso!");

      setSelecionado(undefined);
      setDashbordSelecionado(undefined);

      setControleModal(false);
    } catch (e:any) {
      console.error(e);
      toast.error(`Erro ao salvar o widget ${e.response?.data.mensagem} ${e.status}.`);
    }
  }

  const [widgetUpdateFormi, setWidgetUpdateFormi] = useState<Widget>();
  function abrirUpadateWidget(id: number) {
    if (id !== widgetUpdateFormi?.id) {
      const widgetSelecionado = device?.widgets.find((w) => id === w.id);
      setWidgetUpdateFormi(widgetSelecionado);
    }
  }

  function updateWidgetTopc({ nome, valor }: { nome: string; valor: string }) {
    if (!widgetUpdateFormi) return;

    const novo = {
      ...widgetUpdateFormi,
      topicos: widgetUpdateFormi?.topicos.map((t) =>
        t.nome === nome ? { ...t, valor } : t,
      ),
    };
    setWidgetUpdateFormi(novo);
  }

  function alteraNome(titulo: string) {
    if (!widgetUpdateFormi) return;

    const novo = {
      ...widgetUpdateFormi,
      titulo: titulo,
    };

    setWidgetUpdateFormi(novo);
  }

  const [controleAdd, setControleAdd] = useState<boolean>(false);

  function OpenWidget() {
    setControleAdd(true);
  }

  function CloseWidget() {
    setControleAdd(false);
    setSelecionado(undefined);
    setDashbordSelecionado(undefined);
  }

  async function deletarWidget(widget: Widget) {
    const response = window.confirm(
      `Deseja realmente deletar o Widget:${widget.titulo}`,
    );

    if (!response) return;

    try {
      api.delete(`/widget/${widget.id}`);

      setSelecionado(undefined);
      setDashbordSelecionado(undefined);
      setControleModal(false);
    } catch (e:any) {
      toast.error(`Erro ao Deletar Widget ${e.response?.data.mensagem} ${e.status}`);
      console.error(e.response?.data.mensagem,e.status);
    }
  }

  return (
    <section className="overlay">
      <div className="modal-widget-container">
        <header className="modal-widget-header">
          <h2>Configurar Widgets</h2>
        </header>

        <section className="modal-widget-device">
          <strong>Nome:</strong>
          <span>{device?.nome}</span>

          <strong>Device ID:</strong>
          <span>{device?.deviceId}</span>

          <strong>Descrição:</strong>
          <span>{device?.descricao}</span>
        </section>

        <section className="modal-widget-body">
          <h3>Widgets Configurados</h3>
          <div className="widgets-adcionado">
            {device && device.widgets.length > 0 ? (
              device.widgets.map((w) => {
                const Componete = componetes[w.tipo];
                return (
                  <div
                    className={
                      widgetUpdateFormi?.id === w.id
                        ? "widget w-selected"
                        : "widget"
                    }
                    key={w.id}
                    onClick={() => abrirUpadateWidget(w.id)}
                  >
                    <div
                      className={
                        widgetUpdateFormi?.id === w.id
                          ? "w-cont w-cont-sected"
                          : "w-cont"
                      }
                    >
                      <h1>Titulo: {w.titulo}</h1>
                      {<Componete preview={true} />}
                    </div>
                    {widgetUpdateFormi?.id === w.id && (
                      <div className="c-topicos">
                        <label htmlFor="nome:" className="in-lb">
                          Nome:
                        </label>
                        <input
                          id="nome"
                          type="text"
                          className="in-imp"
                          placeholder={`Digite Nome`}
                          value={widgetUpdateFormi.titulo}
                          onChange={(e) => alteraNome(e.target.value)}
                        />
                        {widgetUpdateFormi.topicos.map((t) => (
                          <div>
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
                              placeholder={`Digite ${t}`}
                              value={t.valor ?? ""}
                              onChange={(e) =>
                                updateWidgetTopc({
                                  nome: t.nome,
                                  valor: e.target.value,
                                })
                              }
                            />
                          </div>
                        ))}
                        <div className="bW">
                          <button
                            className="button-desativadoAtivo"
                            onClick={() => deletarWidget(widgetUpdateFormi)}
                          >
                            <Trash2 size={16} />
                            Deletar
                          </button>
                          <button
                            className="button-ativadoAtivo"
                            onClick={() => salvarConfiguracao()}
                          >
                            <RefreshCw size={16} />
                            Atulizar
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setWidgetUpdateFormi(undefined);
                            }}
                            className="button-desativadoAtivo"
                          >
                            <X size={16} />
                            Cancelar
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <h2>Widget Não Existe</h2>
            )}
          </div>
          {controleAdd && (
            <div className="new-widget">
              <span>Selecione o Dashbord:</span>
              <select
                name="dashbords"
                id="dashbords"
                className="select-dashbords"
                onChange={(e) =>
                  setDashbordSelecionado(
                    dashboards.find((d) => d.id === Number(e.target.value)),
                  )
                }
              >
                <option key={0} value={""}>
                  Selecione:
                </option>
                {dashboards && dashboards.length > 0 ? (
                  dashboards.map((dashboard) => (
                    <option key={dashboard.id} value={dashboard.id}>
                      {dashboard.nome}
                    </option>
                  ))
                ) : (
                  <option value="">Nenhum dashboard disponível</option>
                )}
              </select>
              <GaleriaWidgets setDados={setSelecionado} />
            </div>
          )}

          <button
            className="btn-add-widget"
            onClick={() => (!controleAdd ? OpenWidget() : salvarConfiguracao())}
          >
            <Save size={18} />
            {controleAdd ? "Adicionar Widget" : "Criar Novo Widget"}
          </button>

          {controleAdd && (
            <button
              className="button-desativadoAtivo"
              onClick={() => CloseWidget()}
            >
              <X size={18} />
              Cancelar
            </button>
          )}
        </section>

        <footer className="modal-widget-footer">
          <button
            className="btn-cancelar"
            onClick={(e) => {
              e.stopPropagation();
              setControleModal(false);
            }}
          >
            <X size={18} />
            Cancelar
          </button>
        </footer>
      </div>
    </section>
  );
}
