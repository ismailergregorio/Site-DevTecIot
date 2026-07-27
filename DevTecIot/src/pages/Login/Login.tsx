import { Link } from "react-router-dom";
import "./css-Login.css";
import api from "../../Services/Api";
import { toast } from "react-toastify";
import { useState } from "react";
import { useAuth } from "../../context/AlthContext";
import { useNavigate } from "react-router-dom";


export default function Login() {
  const navegate = useNavigate();
  const [email, setEmail] = useState<string>();
  const [senha, setSenha] = useState<string>();

  const {login} = useAuth();

  async function loginMaster() {
    try {
      const resposta = await api.post(
        "/auth/login", { email, senha }
      )
      login(resposta.data)
      console.log(resposta.data)
      navegate("/")
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (e: any) {
      toast.error(`Erro no login: ${e.response?.data.mensagem} ${e.status}`)
    }
  }
  return (
    <main className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h1>IoT Dashboard</h1>
          <p>Acesse sua conta</p>
        </div>

        <div className="login-form">
          <div className="campo">
            <label>E-mail</label>

            <input type="email" placeholder="Digite seu e-mail" onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="campo">
            <label>Senha</label>

            <input type="password" placeholder="Digite sua senha" onChange={(s) => setSenha(s.target.value)} />
          </div>

          <button className="login-button" onClick={() => loginMaster()}>
            Entrar
          </button>

          <Link to={"/recuperar"}>
            <button type="button" className="recuperar-senha">
              Esqueci minha senha
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}