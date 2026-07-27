import type { Mensagem, WebSocketContextType } from "../types/Types";

export function filtraMensagem({
  ws,
  textPayLoad,
}: {
  ws: WebSocketContextType | null;
  textPayLoad: string;
}): Mensagem | undefined {
  return (ws?.mensagens ?? []).find((mensagem) =>
    mensagem?.payload?.topic?.includes(textPayLoad),
  );
}
