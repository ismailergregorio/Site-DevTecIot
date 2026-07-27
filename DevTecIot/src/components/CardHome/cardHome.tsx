import { Home, type LucideIcon } from "lucide-react";
import "./css-Card.css";
export default function CardHome({
  text,
  Icon = Home,
  valor = 0,
}: {
  text?: string;
  Icon?: LucideIcon;
  valor?: number;
}) {
  return (
    <div className="card">
      <div className="hederCardHome">
        <span>{text}</span>
        <Icon size={20} />
      </div>
      <div className="valorCardHome">
        <h2>{valor}</h2>
      </div>
    </div>
  );
}
