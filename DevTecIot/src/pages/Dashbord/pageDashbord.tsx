import Layout from "../../components/Layout/Layout";
import { useEffect, useRef, useState } from "react";
import { GridStack } from "gridstack";

import "gridstack/dist/gridstack.min.css";
import "./css-pageDashbord.css";
import { Settings, X } from "lucide-react";
import type { Dashboard } from "../../types/Types";
import api from "../../Services/Api";
import { toast } from "react-toastify";
import { componetes } from "../../components/Widgets/GaleriaWidgests/listaWidgets";

export default function PaginaDashbord() {
  const [loading, setLoading] = useState(true);
  const [dashbords, setDashbords] = useState<Dashboard[]>([]);
  const [selectedDashbord, setSelectedDashbord] = useState<Dashboard>();

  const [editar, setEditar] = useState<boolean>(true);

  const gridRef = useRef<HTMLDivElement>(null);
  const grid = useRef<GridStack | null>(null);

  async function getDashbords() {
    try {
      const response = await api.get("/dashboard/my-dashbord");
      setDashbords(response.data);

      if (response.data.length > 0) {
        setSelectedDashbord(response.data[0]);
      }
    } catch (e: any) {
      console.error(e);
      toast.error(
        `Erro ao buscar dashboards ${e.response?.data.mensagem} ${e.status}.`,
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getDashbords();
  }, []);

  // Inicializa a GridStack apenas uma vez
  useEffect(() => {
    if (!gridRef.current || grid.current) return;

    grid.current = GridStack.init(
      {
        float: true,
        animate: true,
        cellHeight: 30,
        margin: 5,

        disableDrag: editar,
        disableResize: editar,
        columnOpts: {
          columnWidth: 100,
          layout: "move",
        },
      },
      gridRef.current,
    );

    if (editar === false) {
      grid.current.on("change", async (_, items) => {
        if (!items.length) return;

        const widget = {
          id: Number(items[0].id),
          x: String(items[0].x),
          y: String(items[0].y),
          w: String(items[0].w),
          h: String(items[0].h),
        };
        await api.put(`/widget/mover/${widget.id}`, widget);
      });
    }

    return () => {
      grid.current?.destroy(false);
      grid.current = null;
    };
  }, [editar]);

  // Sempre que mudar o dashboard, registra os novos widgets
  useEffect(() => {
    if (!grid.current) return;

    requestAnimationFrame(() => {
      gridRef.current
        ?.querySelectorAll(".grid-stack-item")
        .forEach((el) => grid.current?.makeWidget(el as HTMLElement));
    });
  }, [selectedDashbord]);

  return (
    <Layout title="Dashboard">
      <div className="header-dashbord">
        <select
          className="select-dashbord"
          value={selectedDashbord?.id ?? ""}
          onChange={(e) => {
            const dash = dashbords.find((d) => d.id === Number(e.target.value));

            setSelectedDashbord(dash);
          }}
        >
          <option key={0} value={0}>
            Selecione Um Dash
          </option>
          {dashbords.length > 0 ? (
            dashbords.map((dashbord) => (
              <option key={dashbord.id} value={dashbord.id}>
                {dashbord.nome}
              </option>
            ))
          ) : (
            <option value="">Nenhum dashboard disponível</option>
          )}
        </select>

        <div className="button-dashbord">
          <button
            className={`btn-dashbord ${!editar && "button-desativadoAtivo"}`}
            onClick={() => setEditar(!editar)}
          >
            {editar ? <Settings size="1rem" /> : <X size="1rem" />}
            {editar ? "Editar" : "Cancelar"}
          </button>
        </div>
      </div>
      
      <h2>Dashboard: {selectedDashbord?.nome}</h2>

      <div className="grid-stack" ref={gridRef}>
        {selectedDashbord?.widgets.map((w) => {
          const Componete = componetes[w.tipo];
          return (
            <div
              key={w.id}
              className="grid-stack-item"
              gs-id={String(w.id)}
              gs-x={String(w.x)}
              gs-y={String(w.y)}
              gs-w={String(w.w)}
              gs-h={String(w.h)}
            >
              <div className="grid-stack-item-content">
                <Componete
                  preview={false}
                  topcos={w.topicos}
                  dadosDevice={w.device}
                  nome={w.titulo}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Layout>
  );
}
