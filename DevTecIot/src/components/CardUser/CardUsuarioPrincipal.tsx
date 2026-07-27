import type { User } from "../../types/Types";
import "./css-CardUsuarioPrincipal.css";

export default function CardUsuarioPrincipal({ usuario }: { usuario: User }) {
  return (
    <section className="card-usuario-principal">
      <div className="usuario-header">
        <div className="cardheaderUser">
          <div className="avatar">
            {usuario.nome[0]}
            {usuario.sobrenome[0]}
          </div>

          <div className="usuario-info">
            <h2>
              {usuario.nome} {usuario.sobrenome}
            </h2>
            <p>{usuario.role}</p>
            <p>{usuario.email}</p>
          </div>
        </div>
      </div>

      <div className="usuario-dados">
        <div>
          <h3>Telefone</h3>
          <p>{usuario.telefone}</p>
        </div>
        <div>
          <h3>Status</h3>
          <p className="ativadoAtivo">
            {usuario.status ? "Ativo" : "Desativado"}
          </p>
        </div>
      </div>
    </section>
  );
}
