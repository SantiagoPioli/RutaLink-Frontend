
import { Link, useLocation, useParams } from "react-router-dom";

import LoadStatusBadge from "../components/LoadStatusBadge";
import { useLoads } from "../context/LoadsContext";
import { formatDate } from "../utils/date";

function CargaDetalle() {
  const { id } = useParams();
  const location = useLocation();
  const { loads } = useLoads();

  const load = loads.find((item) => item.id === id);

  if (!load) {
    return (
      <main className="dashboard">
        <div className="empty-state">
          <h1>Carga no encontrada</h1>
          <p>
            No existe una carga con el identificador {id || "indicado"}.
          </p>
          <Link to="/cargas" className="button button--primary">
            Volver a la bolsa de cargas
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="dashboard">
      <Link to="/cargas" className="back-link">
        ← Volver a la bolsa de cargas
      </Link>

      {location.state?.created && (
        <p className="form-success" role="status">
          La carga {load.id} se publicó correctamente.
        </p>
      )}

      <section className="dashboard__welcome detail-header">
        <div>
          <div className="detail-title-row">
            <h1>Carga {load.id}</h1>
            <LoadStatusBadge status={load.status} />
          </div>

          <p>
            {load.origin} → {load.destination}
          </p>
        </div>

        <Link to="/cargas/nueva" className="dashboard__publish-btn">
          + Publicar otra carga
        </Link>
      </section>

      <section className="detail-grid" aria-label="Detalle de la carga">
        <article className="panel">
          <h2>Ruta</h2>

          <dl className="detail-list">
            <div>
              <dt>Origen</dt>
              <dd>{load.origin}</dd>
            </div>

            <div>
              <dt>Destino</dt>
              <dd>{load.destination}</dd>
            </div>

            <div>
              <dt>Distancia estimada</dt>
              <dd>{load.distance || "A calcular"}</dd>
            </div>

            <div>
              <dt>Fecha de carga</dt>
              <dd>{formatDate(load.date)}</dd>
            </div>
          </dl>
        </article>

        <article className="panel">
          <h2>Mercadería y vehículo</h2>

          <dl className="detail-list">
            <div>
              <dt>Mercadería</dt>
              <dd>{load.cargo}</dd>
            </div>

            <div>
              <dt>Vehículo solicitado</dt>
              <dd>{load.truck}</dd>
            </div>

            <div>
              <dt>Peso</dt>
              <dd>{load.weight || "A convenir"}</dd>
            </div>

            <div>
              <dt>Empresa publicadora</dt>
              <dd>{load.company || "No informada"}</dd>
            </div>
          </dl>
        </article>

        <article className="panel panel--wide">
          <h2>Descripción</h2>
          <p className="detail-description">
            {load.description || "Sin descripción adicional."}
          </p>
        </article>
      </section>
    </main>
  );
}

export default CargaDetalle;
