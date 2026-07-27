import { createContext, useState, useEffect, use } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import { EnviarMesagen } from "../model/EnviarMesagen";
import type { Mensagem, User, WebSocketContextType } from "../types/Types";
import { useAuth } from "./AlthContext";
import { apiURL, wsURL } from "../utils/hosts";

export const WebSocketContext = createContext<WebSocketContextType | null>(
  null,
);

function WebSocketProvider({ children }: { children: React.ReactNode }) {
  const [client, setClient] = useState<Client | null>(null);
  const [mensagens, setMensagens] = useState<Mensagem[]>([]);
  const [conectado, setConectado] = useState<boolean>(false);
  const [mqttConectado, setMqttConectado] = useState<boolean>(false);
  const token = localStorage.getItem("token");
  const { user } = useAuth<User>();

  useEffect(() => {
    if (user?.token) {
      const socket = new SockJS(wsURL);

      const stompClient = new Client({
        webSocketFactory: () => socket,
        connectHeaders: {
          Authorization: `Bearer ${token}`,
        },
        reconnectDelay: 5000,
        onConnect: () => {
          console.log("✅ Conectado!");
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
            dados: { conectado: true },
          });
        },
        onDisconnect: () => {
          console.log("Desconectado");
          setConectado(false);
        },

        onWebSocketClose: () => {
          console.log("Conexão fechou");
          setConectado(false);
        },

        onStompError: () => {
          console.log("Erro STOMP");
          setConectado(false);
        },
      });

      stompClient.activate();
      setClient(stompClient);

      return () => {
        stompClient.deactivate();
        setClient(null);
      };
    }
  }, [user?.token]);

  return (
    <WebSocketContext.Provider
      value={{ client, mensagens, conectado, mqttConectado }}
    >
      {children}
    </WebSocketContext.Provider>
  );
}

export default WebSocketProvider;
// ...existing code...
