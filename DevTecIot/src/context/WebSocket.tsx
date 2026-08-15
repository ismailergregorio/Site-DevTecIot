import { createContext, useEffect, useState } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import { EnviarMesagen } from "../model/EnviarMesagen";
import type { Mensagem, WebSocketContextType } from "../types/Types";
import { wsURL } from "../utils/hosts";
import { useAuth } from "./useAurh";

export const WebSocketContext = createContext<WebSocketContextType | null>(
  null,
);

function WebSocketProvider({ children }: { children: React.ReactNode }) {
  const [client, setClient] = useState<Client | null>(null);
  const [mensagens, setMensagens] = useState<Mensagem[]>([]);
  const [conectado, setConectado] = useState<boolean>(false);
  const [mqttConectado, setMqttConectado] = useState<boolean>(false);

  const { user } = useAuth();

  useEffect(() => {
    if (!user?.token) {
      setConectado(false);
      return;
    }

    const stompClient = new Client({
      // Cria um NOVO SockJS a cada tentativa de conexão/reconexão
      webSocketFactory: () => {
        console.log("🔄 Criando conexão SockJS...");
        return new SockJS(wsURL);
      },

      connectHeaders: {
        Authorization: `Bearer ${user.token}`,
      },

      // Tenta reconectar a cada 5 segundos
      reconnectDelay: 500,

      onConnect: () => {
        console.log("✅ WebSocket conectado!");

        setConectado(true);

        stompClient.subscribe("/topic/app", (msg) => {
          const data = JSON.parse(msg.body);

          setMensagens([data]);

          if (data.payload.topic === "servidor/conexao/status") {
            setMqttConectado(data.payload.dados.conectado);
          }

          if (data.payload.topic === "servidor/conexao/erro") {
            setMqttConectado(data.payload.dados.conectado);
          }
        });

        EnviarMesagen(stompClient, {
          topic: "status/mqtt",
          dados: {
            conectado: true,
          },
        });
      },

      onDisconnect: () => {
        console.log("❌ STOMP desconectado");

        setConectado(false);
      },

      onWebSocketClose: () => {
        console.log("🔴 WebSocket fechado");

        setConectado(false);
      },

      onWebSocketError: (error) => {
        console.error("⚠️ Erro no WebSocket:", error);

        setConectado(false);
      },

      onStompError: (frame) => {
        console.error("⚠️ Erro STOMP:", frame);

        setConectado(false);
      },
    });

    // Inicia conexão
    stompClient.activate();

    setClient(stompClient);

    // Limpeza quando o usuário sair ou o token mudar
    return () => {
      console.log("🛑 Encerrando WebSocket...");

      stompClient.deactivate();

      setClient(null);
      setConectado(false);
    };
  }, [user?.token]);

  return (
    <WebSocketContext.Provider
      value={{
        client,
        mensagens,
        conectado,
        mqttConectado,
      }}
    >
      {children}
    </WebSocketContext.Provider>
  );
}

export default WebSocketProvider;
