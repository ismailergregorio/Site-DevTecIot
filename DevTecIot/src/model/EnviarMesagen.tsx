import type { Client } from "@stomp/stompjs";

export function EnviarMesagen(
  client: Client | null,
  { topic, dados }: { topic: string; dados: object }
) {

  if (!client || !client.connected) {
    console.warn("STOMP ainda não conectado.");
    return;
  }

  const mensagem = {
    deviceId: "app",
    payload: {
      deviceId: "app",
      topic: `app/${topic}`,
      dados,
    },
  };

  client.publish({
    destination: "/app/teste",
    body: JSON.stringify(mensagem),
  });
}