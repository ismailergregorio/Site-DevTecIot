import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/PaginaHome/home.js";
import Configuracao from "./pages/PaginaConfiguracao/configuracao.js";
import Dispositivo from "./pages/PaginaDispositivo/dispositivo.js";
import Conta from "./pages/PaginaConta/conta.js";
import PaginaGerenciaDispositivo from "./pages/PaginaGerenciarDispositivo/PaginaGerenciaDispositivo.js";
import PaginaDeAtulizacao from "./pages/PaginaDeAtulizacao/PaginaDeAtulizacao.js";
import Login from "./pages/Login/Login.js";
import RecuperarSenha from "./pages/Login/RecuperarSenha.js";
import PrivateRouter from "./routes/PrivateRoutes.js";
import PaginaDashbord from "./pages/Dashbord/pageDashbord.js";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashbord"
          element={
            <PrivateRouter>
              <PaginaDashbord />
            </PrivateRouter>
          }
        />
        <Route
          path="/recuperar"
          element={
            <PrivateRouter>
              <RecuperarSenha />
            </PrivateRouter>
          }
        />
        <Route
          path="/"
          element={
            <PrivateRouter>
              <Home />
            </PrivateRouter>
          }
        />
        <Route
          path="/dispositivos"
          element={
            <PrivateRouter>
              <Dispositivo />
            </PrivateRouter>
          }
        />
        <Route
          path="/conta"
          element={
            <PrivateRouter>
              <Conta />
            </PrivateRouter>
          }
        />
        <Route path="/configuracao" element={<Configuracao />} />
        <Route
          path="/gerenciar-dispositivo/:deviceId"
          element={
            <PrivateRouter>
              <PaginaGerenciaDispositivo />
            </PrivateRouter>
          }
        />
        <Route
          path="/atulizacao"
          element={
            <PrivateRouter>
              <PaginaDeAtulizacao />
            </PrivateRouter>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
