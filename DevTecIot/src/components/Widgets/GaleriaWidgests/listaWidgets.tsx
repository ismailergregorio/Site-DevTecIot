import type { DadosWidgets } from "../../../types/Types";
import WidgetCaixaDeAgua from "../WidgetCaixaDeAgua/WidgetCaixaDeAgua";
import WidgetDoor from "../WidgetDoor/widgetDoor";
import WidgetsButon from "../WidgetEstado/widgetsEstado";
import WidgetMotor from "../WidgetMotor/widgetMotor";
import WidgetConsumo from "../WidgetsConsumo/widgetsConsumo";
import WidgetSinal from "../WidgetSinal/widgetSinal";
import WidgetSlider from "../WidgetSlide/widgetSlide";
import WidgetPrevisaoMax from "../WidgetsPrevisaoTempo/WidgetPrevisaoMax/WidgetPrevisaoMax";
import WidgetPrevisaoMin from "../WidgetsPrevisaoTempo/WidgetPrevisaoMin/WidgetPrevisaoMin";
import WidgetTemperatura from "../WidgetsTemperatura/widgetsTemperatura";
import WidgetUmidade from "../WidgetsUmidade/widgetsUmidade";

export const componetes:any = {
  WidgetLigaDeslida: WidgetsButon,
  WidgetConsumo: WidgetConsumo,
  WidgetSinal: WidgetSinal,
  WidgetTemp: WidgetTemperatura,
  WidgetUmi: WidgetUmidade,
  WidgetMotor: WidgetMotor,
  WidgetSlider: WidgetSlider,
  WidgetDoor: WidgetDoor,
  WidgetCaixaDeAgua:WidgetCaixaDeAgua,
  WidgetPrevisaoMax:WidgetPrevisaoMax,
  WidgetPrevisaoMin:WidgetPrevisaoMin
};

export const ListaWidget: DadosWidgets[] = [
  {
    tipo: "WidgetLigaDeslida",
    nome: "Liga/Deslida",
    listaComandos: [
      { nome: "topcoStatus", valor: " " },
      { nome: "topcoLiga", valor: " " },
      { nome: "topcoDesliga", valor: " " },
    ],
    posicoes: { id: "1", x: "0", y: "0", w: "2", h: "6" },
    preview: true,
  },
  {
    tipo: "WidgetConsumo",
    nome: "Consumo",
    listaComandos: [
      { nome: "topcoStatus", valor: " " },
      { nome: "topcoBusca", valor: " " },
    ],
    posicoes: { id: "2", x: "0", y: "0", w: "2", h: "6" },
    preview: true,
  },
  {
    tipo: "WidgetSinal",
    nome: "Sinal Wifi",
    listaComandos: [
      { nome: "topcoStatus", valor: " " },
      { nome: "topcoComando", valor: " " },
    ],
    posicoes: { id: "2", x: "0", y: "0", w: "2", h: "6" },
    preview: true,
  },
  {
    tipo: "WidgetTemp",
    nome: "Temperatura",
    listaComandos: [
      { nome: "topcoStatus", valor: " " },
      { nome: "topcoBusca", valor: " " },
    ],
    posicoes: { id: "2", x: "0", y: "0", w: "2", h: "6" },
    preview: true,
  },
  {
    tipo: "WidgetUmi",
    nome: "Umidade",
    listaComandos: [
      { nome: "topcoStatus", valor: " " },
      { nome: "topcoBusca", valor: " " },
    ],
    posicoes: { id: "2", x: "0", y: "0", w: "2", h: "6" },
    preview: true,
  },
  {
    tipo: "WidgetMotor",
    nome: "Widget Motor",
    listaComandos: [
      { nome: "topcoStatus", valor: " " },
      { nome: "topcoComando", valor: " " },
    ],
    posicoes: { id: "2", x: "0", y: "0", w: "2", h: "6" },
    preview: true,
  },
  {
    tipo: "WidgetSlider",
    nome: "Widget Slider",
    listaComandos: [
      { nome: "topcoStatus", valor: " " },
      { nome: "topcoComando", valor: " " },
    ],
    posicoes: { id: "2", x: "0", y: "0", w: "2", h: "6" },
    preview: true,
  },
  {
    tipo: "WidgetDoor",
    nome: "Widget Door",
    listaComandos: [
      { nome: "topcoStatus", valor: " " },
      { nome: "topcoComando", valor: " " },
    ],
    posicoes: { id: "2", x: "0", y: "0", w: "2", h: "6" },
    preview: true,
  },
  {
    tipo: "WidgetCaixaDeAgua",
    nome: "Widget Caixa De Agua",
    listaComandos: [
      { nome: "topcoStatus", valor: " " },
      { nome: "topcoComando", valor: " " },
    ],
    posicoes: { id: "2", x: "0", y: "0", w: "2", h: "6" },
    preview: true,
  },
    {
    tipo: "WidgetPrevisaoMax",
    nome: "Widget Previsao Max",
    listaComandos: [
      { nome: "topcoStatus", valor: " " },
      { nome: "topcoComando", valor: " " },
    ],
    posicoes: { id: "2", x: "0", y: "0", w: "2", h: "6" },
    preview: true,
  },
    {
    tipo: "WidgetPrevisaoMin",
    nome: "Widget Previsao Min",
    listaComandos: [
      { nome: "topcoStatus", valor: " " },
      { nome: "topcoComando", valor: " " },
    ],
    posicoes: { id: "2", x: "0", y: "0", w: "2", h: "6" },
    preview: true,
  },
];
