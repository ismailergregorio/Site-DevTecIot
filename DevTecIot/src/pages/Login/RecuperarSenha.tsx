import { Link } from "react-router-dom";
import "./css-RecuperarSenha.css";

export default function RecuperarSenha() {
  return (
    <main className="recuperar-page">
      <div className="recuperar-card">
        <div className="recuperar-header">
          <h1>Recuperar Senha</h1>

          <p>
            Informe o e-mail cadastrado para receber as instruções de
            recuperação.
          </p>
        </div>

        <form className="recuperar-form">
          <div className="campo">
            <label>E-mail</label>

            <input type="email" placeholder="Digite seu e-mail" />
          </div>

          <button type="submit" className="enviar-button">
            Enviar Link de Recuperação
          </button>
          <Link to={"/login"}>
            <button type="button" className="voltar-button">
              Voltar para Login
            </button>
          </Link>
        </form>
      </div>
    </main>
  );
}