import { Bolt, TestTubeDiagonal } from "lucide-react";
import "./css-cardDispositivo.css";
import GraficoParaCard from "../GraficoParaCard/GraficoParaCard.tsx";
import type { Dispositivo, Mensagem } from "../../types/Types.tsx";
import { useContext, useEffect, useState } from "react";
import { WebSocketContext } from "../../context/WebSocket.tsx";
import { useNavigate } from "react-router-dom";

type Props = {
    device: Dispositivo ;
};


export default function CardDispositivo({ device }: Props) {

    const navegate = useNavigate()

    const ws = useContext(WebSocketContext);
    const [ip, setIp] = useState<string>("");

    useEffect(() => {
        if (!ws?.mensagens) return;

        const filtradas = ws.mensagens.filter(m =>
            m.payload?.topic === `iot/${device.deviceId}/status`
        );

        if (filtradas.length > 0) {
            const ultima = filtradas[filtradas.length - 1];
            setIp(ultima.payload?.dados?.ip || "");
        }

    }, [ws?.mensagens, device]);


    return (
        <div className="card-dispositivo">
            <div className="card-info">
                <div>
                    <div className="card-header">
                        <p><strong>DeviseId: </strong>{device.deviceId}</p>
                        <p><strong>Nome: </strong>{device.nome}</p>
                        <p><strong>Descrição: </strong>{device.descricao}</p>
                        <p><strong>IP: </strong>{ip}</p>
                        <p><strong>Placa:</strong>{device.placa}</p>
                    </div>
                </div>
                <div className="card-footer">
                    <button className="btn" onClick={() => navegate(`/gerenciar-dispositivo/${device.deviceId}`)}><Bolt className="icon" /></button>
                    <button className="btn"><TestTubeDiagonal className="icon" /></button>
                </div>
            </div>
            <div className="containe-logs">
                <GraficoParaCard deviceId={device.deviceId}/>
            </div>
        </div>
    );
}