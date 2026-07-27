import type { ReactNode } from "react";
import "./css-conteinerWidget.css";
import "../css-widgets.css";
import { Settings } from "lucide-react";

type ConteinerWidgetsProps = {
  titulo: string;
  id: string;
  preview:boolean
  children: ReactNode;
};

export default function ConteinerWidgets({
  titulo="Não Definido",
  id="Não Identificado",
  preview,
  children,
}: ConteinerWidgetsProps) {
  return (
    <div className={`container-widget ${preview ? "widget-preview" : ""}`}>
      <div className="w-header">
        <div className="c-header">
          <h2>{titulo}</h2>
          {id && <span className="f-id">ID: {id}</span>}
        </div>
        <div className="hc-icon">
          <Settings size={"1.5rem"} className="h-icon"/>
        </div>
      </div>

      <div className="conteudo">{children}</div>
    </div>
  );
}
