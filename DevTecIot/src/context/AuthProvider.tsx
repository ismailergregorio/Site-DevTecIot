import { jwtDecode } from "jwt-decode";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import type {
  AuthContextType,
  DadosLogin,
  User,
  UserToken,
} from "../types/Types";
import { AuthContext } from "./AuthContext";
interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  function montarUsuario(token: string): User {
    const decode: UserToken = jwtDecode(token);

    return {
      token,
      email: decode.sub,
      nome: decode.nome,
      sobrenome: decode.sobrenome,
      telefone: decode.telefone,
      role: decode.role,
      status: decode.status,
    };
  }

  useEffect(() => {
    try {
      const token = localStorage.getItem("token");

      if (token) {
        const usuario = montarUsuario(token);
        setUser(usuario);
      }
    } catch (error) {
      console.error("Erro ao recuperar token:", error);
      localStorage.removeItem("token");
    } finally {
      setLoading(false);
    }
  }, []);

  function login(data: DadosLogin) {
    console.log(data);
    try {
      localStorage.setItem("token", data.token);
      localStorage.setItem("refrashToken", data.refrashToken);

      const usuario = montarUsuario(data.token);

      setUser(usuario);
    } catch (error) {
      console.error("Erro ao realizar login:", error);
    }
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("refrashToken");
    setUser(null);
  }

  const value: AuthContextType = {
    user,
    login,
    logout,
    authenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
