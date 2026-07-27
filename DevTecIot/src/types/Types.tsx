import type { Client } from "@stomp/stompjs";
import type { componetes } from "../components/Widgets/GaleriaWidgests/listaWidgets";

export interface Mensagem {
  deviceId: string;
  payload: { deviceId: string; topic: string; dados: any };
}
export interface WebSocketContextType {
  conectado: boolean;
  client: Client | null;
  mensagens: Mensagem[];
  mqttConectado: boolean;
}
export interface DadosMensagem {
  nome?: string;
  ip?: string;
  id?: string | number;
  deviceId?: string;
  descricao?: string;
}

export interface Dispositivo {
  id: string;
  nome: string;
  deviceId: string;
  descricao: string;
  placa: string;
}

export interface DispositivoHome {
  id: string;
  nome: string;
  deviceId: string;
  descricao: string;
  placa: string;
  online: boolean;
}

export interface ModalAdicionarDispositivo {
  dispositivo: Dispositivo;
  confirmacao: (confirmar: boolean) => void;
}

export interface CriarDispositivo {
  nome: string;
  idDispositivo: string;
  descricao: string;
}

export interface DispositivoH {
  id: string;
  nome: string;
  tipo: string;
  status: "online" | "offline" | "manutencao";
  bateria?: number;
  rssi?: number;
  ultimaComunicacao: string;
}

export interface Arquivo {
  nome: string;
  tamanho: number;
  dataModificacao: number;
  status: string;
  url_download: string;
}

export interface User {
  token: string;
  email: string;
  nome: string;
  sobrenome: string;
  status: string;
  telefone: string;
  role: string;
}

export interface UserToken {
  token: string;
  sub: string;
  nome: string;
  sobrenome: string;
  status: string;
  telefone: string;
  role: string;
}
export type DadosLogin = {
  token: string;
  refrashToken: string;
};

export interface AuthContextType {
  user: User | null;
  login: (data: DadosLogin) => void;
  logout: () => void;
  authenticated: boolean;
}

export interface UserMaster {
  id: number;
  email: string;
  nome: string;
  sobrenome: string;
  status: string;
  telefone: string;
  roles: string;
}
type TipoWidget = keyof typeof componetes;

export interface Topico{
  nome:string
  valor:string
}
export interface DadosWidgets {
  tipo: TipoWidget;
  nome: string;
  posicoes: { id: string; x: string; y: string; w: string; h: string };
  listaComandos: Topico[];
  preview: boolean;
}

export interface ListaComandos {
  listaComandos: Record<string, string>[];
}

export interface DashboardPost {
  nome: string;
  descricao: string;
  widgets: DadosWidgets[];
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
  topicos: Topico[];
}

export interface Dashboard {
  id: number;
  nome: string;
  descricao: string;
  widgets: Widget[];
  dataDeCriacao: Date;
  dataDeAtulizacao: Date;
}
