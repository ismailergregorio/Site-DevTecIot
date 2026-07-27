import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Home,
  Settings,
  User,
  Monitor,
  RefreshCw,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import "./css-SideBar.css";
type Props = {
  menuAberto:boolean
}
export default function SideBar({menuAberto}:Props) {
  const navigate = useNavigate();
  function logOut(){
    localStorage.clear();
    navigate("/login")
  }

  return (
    <nav
      className={`sidebar`}
    >
      <div className="cont-m">
        <div className="logo">
          <span className="logo-text">Logo</span>
        </div>
        <ul className="menu">
          <li>
            <Link to="/dashbord">
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </Link>
          </li>
          <li>
            <Link to="/">
              <Home size={20} />
             <span>Home</span>
            </Link>
          </li>
          <li>
            <Link to="/dispositivos">
              <Monitor size={20} />
             <span>Dispositivos</span>
            </Link>
          </li>
          <li>
            <Link to="/atulizacao">
              <RefreshCw size={20} />
              <span>Atulização</span>
            </Link>
          </li>
        </ul>
      </div>
      <div className="user cont-m">
        <ul className="submenu">
          <li>
            <Link to="/configuracao">
              <Settings size={20} />
              <span>Configurações</span>
            </Link>
          </li>
          <li>
            <Link to="/conta">
              <User size={20} />
              <span>Conta</span>
            </Link>
          </li>
          <button className="button-desativadoAtivo" onClick={() => logOut()}>
            <LogOut size={20} />
           <span>sair</span>
          </button>
        </ul>
      </div>
    </nav>
  );
}
