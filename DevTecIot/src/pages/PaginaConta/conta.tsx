import { useEffect, useState } from "react";
import CardUsuarioPrincipal from "../../components/CardUser/CardUsuarioPrincipal";
import FormAdicionarUsuario from "../../components/FormAdicionarUsuario/FormAdicionarUser";
import Layout from "../../components/Layout/Layout";
import TabelaUsuarios from "../../components/TabelaUsuario/TabelaUser";
import { useAuth } from "../../context/AlthContext";

export default function Conta() {
  const { user } = useAuth<User>();

  const [update, setUpdate] = useState<boolean>(false);

  return (
    <Layout title="User">
      <h1>Gerenciamento de Usuários</h1>

      <CardUsuarioPrincipal usuario={user} />

      <FormAdicionarUsuario setUpdate={setUpdate} />

      <TabelaUsuarios update={update} usuario={user} setUpdate={setUpdate} />
    </Layout>
  );
}
