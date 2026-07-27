import { Cable, Menu, Rss } from "lucide-react";
import "./css-Header.css";
import { WebSocketContext } from "../../context/WebSocket";
import { useContext } from "react";
type Props = {
  title: string;
  menuAberto: boolean;
  setMenuAberto: React.Dispatch<React.SetStateAction<boolean>>;
};
export default function Header({ title, menuAberto, setMenuAberto }: Props) {
  const client = useContext(WebSocketContext);

  return (
    <header className="header">
      <div className="title-menu">
        <button className="buttonMenu" onClick={()=>{setMenuAberto(!menuAberto);console.log(menuAberto)}}>
          <Menu size={24} />
        </button>
        <h1>{title}</h1>
      </div>

      <div className="status">
        <Cable
          className={`icon-status ${client?.conectado ? "ativadoAtivo" : "desativadoAtivo"}`}
        />
        <Rss
          className={`icon-status ${client?.mqttConectado ? "ativadoAtivo" : "desativadoAtivo"}`}
        />
      </div>
    </header>
  );
}
