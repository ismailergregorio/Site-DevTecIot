import "./css-cardDispositivoNaoEncontrado.css";
export default function CardDispositivoNaoEncotrado({ nome, ip, id, deviceId, descricao, children, jaEncotardo = false }: { nome: string; ip: string; id: string; deviceId: string; descricao: string; children?: React.ReactNode; jaEncotardo?: boolean }) {
    return (
        <div className={`card-dispositivo-nao-encontrado ${jaEncotardo ? "encontrado" : "nao-encotrado"}`}>
            <div className="card-header">
                <h2>Nome do Dispositivo:{nome}</h2>
                <h3>IP do Dispositivo:{ip}</h3>
                <h3>ID do Dispositivo:{id}</h3>
                <h3>Device ID do Dispositivo:{deviceId}</h3>
                <p>Descrição do Dispositivo:{descricao}</p>
            </div>
            <div className="Buttons">
                {children}
            </div>
        </div>
    );
}