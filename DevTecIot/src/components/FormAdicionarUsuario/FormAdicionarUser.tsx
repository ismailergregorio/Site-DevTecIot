import { useState } from "react";
import "./css-FormAdicionarUsuario.css";
import { toast } from "react-toastify";
import api from "../../Services/Api";

interface Props {
  setUpdate: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function FormAdicionarUsuario({setUpdate}:Props) {
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [role, setRole] = useState("");
  const [dadosRoles, setDadosRoles] = useState([
    "ADMIN",
    "OPERADOR",
    "VISUALIZADOR",
  ]);

  const formatarTelefone = (valor: string) => {
    valor = valor.replace(/\D/g, "");

    if (valor.length <= 11) {
      valor = valor.replace(/^(\d{2})(\d)/, "($1) $2");
      valor = valor.replace(/(\d{5})(\d)/, "$1-$2");
    }

    return valor;
  };

  const handleTelefone = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTelefone(formatarTelefone(e.target.value));
  };

  async function postUser() {
    if (!nome.trim()) {
      toast.error("Informe o nome.");
      return;
    }

    if (!sobrenome.trim()) {
      toast.error("Informe o sobrenome.");
      return;
    }

    const telefoneLimpo = telefone.replace(/\D/g, "");

    if (!telefoneLimpo) {
      toast.error("Informe o telefone.");
      return;
    }

    if (telefoneLimpo.length !== 11) {
      toast.error("Telefone inválido. Ex: (27) 99999-9999");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      toast.error("Informe o e-mail.");
      return;
    }

    if (!emailRegex.test(email)) {
      toast.error("E-mail inválido.");
      return;
    }

    if (!senha) {
      toast.error("Informe a senha.");
      return;
    }

    if (senha.length < 6) {
      toast.error("A senha deve possuir no mínimo 6 caracteres.");
      return;
    }

    if (!role) {
      toast.error("Selecione uma função.");
      return;
    }

    const usuario = {
      email: email,
      senha: senha,
      nome: nome,
      sobrenome: sobrenome,
      telefone: telefoneLimpo,
      role: role,
    };

    try {
      await api.post("/user", usuario);
      toast.success(`Usuario ${nome} ${sobrenome} criado com susseso`);
      
      setUpdate(true);

      setNome("");
      setSobrenome("")
      setSenha("");
      setEmail("");
      setTelefone("");
      setRole("");

    } catch (e: any) {
      toast.error(`Erro na Criação: ${e.response?.data?.message || e.message}`);
    }
  }

  return (
    <section className="componente-configuracao">
      <h2>Novo Usuário</h2>

      <div className="grid-usuarios">
        <input
          type="text"
          placeholder="Nome"
          onChange={(e) => setNome(e.target.value)}
        />

        <input
          type="text"
          placeholder="Sobrenome"
          onChange={(e) => setSobrenome(e.target.value)}
        />

        <input
          type="tel"
          placeholder="Telefone"
          value={telefone}
          onChange={handleTelefone}
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Senha"
          onChange={(e) => setSenha(e.target.value)}
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="">Selecione uma função</option>

          {dadosRoles.map((r, index) => (
            <option key={index} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <button onClick={() => postUser()}>Adicionar Usuário</button>
    </section>
  );
}
