import { useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import "./css-pageConfiguracao.css";
import ConfiguracaoDashbord from "./configDashbord";

export default function Configuracao() {
  return (
    <Layout title="Configurações">
      <h1>Configurações</h1>
      <ConfiguracaoDashbord />
    </Layout>
  );
}
