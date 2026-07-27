import "./css-PaginaHome.css";
import CardHome from "../../components/CardHome/cardHome";
import Layout from "../../components/Layout/Layout";
import GraficoParaCard from "../../components/GraficoParaCard/GraficoParaCard";
import TabelaDeStatus from "../../components/TabelaDeStatus/tabelaDeStatus";
import TabelaAtulizacoes from "../../components/TabelaAyulizacoes/TabelaAtulizacoes";
import Gauge from "../../components/Gauge/Gauge";
import { Microchip, Wifi, WifiOff } from "lucide-react";
import TabelaAtulizacoesHome from "../../components/TabelaDeAtulizacoesHome/tabelaDeAtulizacoesHome";
import type { Dispositivo } from "../../types/Types";
import api from "../../Services/Api";
import { useContext, useEffect, useState } from "react";
import { EnviarMesagen } from "../../model/EnviarMesagen";
import { WebSocketContext } from "../../context/WebSocket";
import { filtraMensagem } from "../../model/FiltraMensagem";
export default function Home() {
  const ws = useContext(WebSocketContext); // contém: client, mensagens, conectado, etc.
  const [devices, setDevices] = useState<Dispositivo[]>([]);
  const [listaStatusA, setListaStatusA] = useState<any>([]);

  const [listaDevisEstatus, setListaDevisEstatus] = useState<any>([]);
  const [quantidadeConectado, setQuantidadeConectado] = useState<number>(0);
  const [quantidadeDesconectado, setQuantidadeDesconectado] = useState<number>(0);

  const [quantidadeDevicesEs32, setQuantidadeDevicesEsp32] = useState<number>(0);
  const [quantidadeDevicesEs8266, setQuantidadeDevicesEsp8266] = useState<number>(0);
  const [quantidadeDevicesDesconhecido,setQuantidadeDevicesDesconhecido] = useState<number>(0);

  async function getDevices() {
    try {
      const resposta = await api.get("/device/devices");
      setDevices(resposta.data);
    } catch (e: any) {
      console.log(e.response?.data?.mensagem);
    }
  }

  useEffect(() => {
    getDevices();
    if (ws?.conectado) {
      EnviarMesagen(ws?.client, {
        topic: "devices/statusA",
        dados: { buscarDispositivos: true },
      });
    }
  }, [ws?.conectado]);

  useEffect(() => {
    const dados: any = filtraMensagem({ ws: ws, textPayLoad: "/statusA" });
    if (dados) {
      if (dados.deviceId !== "devices") {
        setListaStatusA((listaAnterior: any) => [...listaAnterior, dados]);

      }
    }
  }, [ws?.mensagens]);

  useEffect(() => {
    const novaListaParaTabela = devices.map((iten) => ({
      ...iten,
      online: listaStatusA.some(
        (status: any) => status.deviceId === iten.deviceId,
      ),
    }));
    setListaDevisEstatus(novaListaParaTabela);

    setQuantidadeConectado(
      novaListaParaTabela.filter((item) => item.online === true).length,
    );

    setQuantidadeDesconectado(
      novaListaParaTabela.filter((item) => item.online === false).length,
    );

    setQuantidadeDevicesEsp32(novaListaParaTabela.filter((iten) => iten.placa === "ESP32").length)
    setQuantidadeDevicesEsp8266(novaListaParaTabela.filter((iten) => iten.placa === "ESP8266").length)
    setQuantidadeDevicesDesconhecido(novaListaParaTabela.filter((iten)=>  iten.placa !== "ESP8266" && iten.placa !== "ESP32").length)
  }, [listaStatusA, devices]);

  return (
    <Layout title="Dashboard">
      <h1>Home</h1>
      <div className="mainHome">
        <div className="mainHomeDevices">
          <div className="cardsHome">
            <div className="cards">
              <CardHome text="Conectado" valor={quantidadeConectado} Icon={Wifi}></CardHome>
              <CardHome text="Desconectado" valor={quantidadeDesconectado} Icon={WifiOff}></CardHome>
            </div>
            <div className="medidor-home">
              <div className="m">
                <Gauge
                  valor={quantidadeDevicesEs32}
                  inMax={devices.length}
                  icon={<Microchip />}
                  titulo="ESP-32"
                />
              </div>
              <div className="m">
                <Gauge
                  valor={quantidadeDevicesEs8266}
                  inMax={devices.length}
                  icon={<Microchip />}
                  titulo="ESP-8266"
                />
              </div>

              <div className="m">
                <Gauge
                  valor={quantidadeDevicesDesconhecido}
                  inMax={devices.length}
                  icon={<Microchip />}
                  titulo="OUTROS"
                />
              </div>
            </div>
          </div>
          <div className="tabelaHome">
            <TabelaDeStatus title="Deispositivos" dados={listaDevisEstatus} />
          </div>
        </div>
        <div className="logsHome">
          <TabelaAtulizacoesHome />
          <GraficoParaCard mostraEnvioComando={false} />
        </div>
      </div>
    </Layout>
  );
}
