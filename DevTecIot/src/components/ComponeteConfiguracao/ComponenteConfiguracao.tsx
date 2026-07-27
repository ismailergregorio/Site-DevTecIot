/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Mensagem } from "../../types/Types";
import "./css-conponeteConfiguracao.css";

export default function ComponenteConfiguracao({
  mensagem,
}: {
  mensagem?: Mensagem;
}) {
  return (
    <div className="componente-configuracao">
      {mensagem?.payload?.dados &&
        Object.entries(mensagem.payload.dados).map(
          ([conf, valor]: [string, any]) =>
            conf !== "time" ? (
              <div key={conf} className="grupo-configuracao">
                <h2 className="lista-titulo">{conf}</h2>

                <ul>
                  {typeof valor === "object" && valor !== null ? (
                    Object.entries(valor).map(
                      ([chave, valorChave]: [string, any]) => (
                        <li key={chave} className="lista-configuracao">
                          <strong>{chave}:</strong> {String(valorChave)}
                        </li>
                      ),
                    )
                  ) : (
                    <li className="lista-configuracao">{String(valor)}</li>
                  )}
                </ul>
              </div>
            ) : (
              <ul key={conf}>
                <li className="lista-configuracao">
                  <strong>{conf}:</strong> {String(valor)}
                </li>
              </ul>
            ),
        )}
    </div>
  );
}
