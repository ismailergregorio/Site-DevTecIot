import api from "../../Services/Api";
import type { Dispositivo, DispositivoH, DispositivoHome } from "../../types/Types";
import "./css-tabelaDeStatus.css";
import { useEffect, useState } from "react";

const dispositivos: DispositivoH[] = [
  {
    id: "001",
    nome: "Sensor Temperatura 01",
    tipo: "Sensor",
    status: "online",
    bateria: 85,
    rssi: -58,
    ultimaComunicacao: "14:35:22",
  },
  {
    id: "002",
    nome: "Sensor Umidade 02",
    tipo: "Sensor",
    status: "online",
    bateria: 10,
    rssi: -62,
    ultimaComunicacao: "14:34:18",
  },
  {
    id: "003",
    nome: "Sensor Nível 03",
    tipo: "Sensor",
    status: "offline",
    bateria: 0,
    rssi: -90,
    ultimaComunicacao: "13:15:45",
  },
];

export default function TabelaDeStatus({
  title = "Não Definido",
  dados = [],
}: {
  title?: string;
  dados: DispositivoHome[];
}) {
  return (
    <div className="device-card">
      <h2>{title}</h2>
      <hr />
      <table className="device-table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Nome</th>
            <th>DeviceId</th>
            <th>Placa:</th>
            <th>Decrição</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {dados.map((d, index) => (
            <tr key={index}>
              <td>{d.id}</td>
              <td>{d.nome}</td>
              <td>{d.deviceId}</td>
              <td>{d.placa}</td>
              <td>{d.descricao}</td>
              <td>{d.online ? "Online" : "Ofline"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
