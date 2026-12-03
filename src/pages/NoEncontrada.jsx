import { Link } from "react-router-dom";

function NoEncontrada() {
  return (
    <main className="dashboard">
      <div className="empty-state">
        <h1>Página no encontrada</h1>
        <p>La página que buscás no existe o fue movida.</p>
        <Link to="/" className="button button--primary">
          Volver al dashboard
        </Link>
      </div>
    </main>
  );
}

export default NoEncontrada;
