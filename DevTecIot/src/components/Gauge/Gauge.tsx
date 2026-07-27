import { useEffect, useState } from "react";
import "./css-Gauge.css";

export default function Gauge({
  valor = 10,
  inMin = 0,
  inMax = 100,
  outMin = 0,
  outMax = 0.5,
  prefixo = "%",
  icon,
  titulo,
}: {
  valor?: number;
  inMin?: number;
  inMax?: number;
  outMin?: number;
  outMax?: number;
  prefixo?: string;
  icon?: React.ReactNode;
  titulo?: string;
}) {
  function map(valor: number) {
    const mapped =
      ((valor - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;

    return Math.min(outMax, Math.max(outMin, mapped));
  }
  const [valorIncial, setValorInicial] = useState<number>(0);
  
  useEffect(() => {
    setValorInicial(valor);
  }, [valor]);

  return (
    <div className="conteiner-gauge">
      <h2>{titulo}</h2>
      <div className="gauge">
        <div className="gauge-boby">
          <div
            className="pointer"
            style={{ transform: `rotate(${map(valorIncial)}turn)` }}
          ></div>
          <div className="hover">
            <span className="icon-gauge">{icon}</span> <span className="valor-gauge">{valor.toString().slice(0, 2)}{prefixo}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
