import { useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import "./css-pageConfiguracao.css";
import ConfiguracaoDashbord from "./configDashbord";
import ConfiguracaoKeyDevice from "./configKeiDevices";

export default function Configuracao() {
  return (
    <Layout title="Configurações">
      <h1>Configurações</h1>
      <ConfiguracaoDashbord />
      <ConfiguracaoKeyDevice />
    </Layout>
  );
}
