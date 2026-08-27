import "./Estado.css";

function Estado({ nome, sigla, regiao }) {
  return (
    <div className="estado">
      <div className="sigla">{sigla}</div>
      <h2>{nome}</h2>
      <p>Região: <strong>{regiao}</strong></p>
    </div>
  );
}

export default Estado;