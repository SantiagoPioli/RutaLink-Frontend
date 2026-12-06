import { Link } from "react-router-dom";

import LoadStatusBadge from "../components/LoadStatusBadge";
import { useLoads } from "../context/LoadsContext";
import { loadStatuses } from "../data/mockData";
import { formatDate } from "../utils/date";

function Operaciones() {
  const { loads, updateLoadStatus } = useLoads();

  const statusSummary = loadStatuses.map((status) => ({
    status,
    count: loads.filter((load) => load.status === status).length,
  }));

  return (
    <main className="dashboard">
      <section className="dashboard__welcome">
        <div>
          <h1>Mis operaciones</h1>
          <p>
            Consultá las cargas publicadas y actualizá el estado de cada
            operación.
          </p>
        </div>

        <Link to="/cargas" className="dashboard__publish-btn">
          Ver bolsa de cargas
        </Link>
      </section>

      <section className="operations-summary" aria-label="Resumen por estado">
        {statusSummary.map((item) => (
          <article key={item.status} className="summary-card">
            <span>{item.status}</span>
            <strong>{item.count}</strong>
          </article>
        ))}
      </section>

      <section className="dashboard__loads" aria-labelledby="operations-title">
        <div className="dashboard__section-header">
          <div>
            <h2 id="operations-title">Estado de las cargas</h2>
            <p>
              Los cambios se guardan en este navegador. No se envía
              información a un servidor.
            </p>
          </div>
        </div>

        <div className="loads-table-wrapper">
          <table className="loads-table operations-table">
            <thead>
              <tr>
                <th>ID DE CARGA</th>
                <th>ORIGEN / DESTINO</th>
                <th>MERCADERÍA</th>
                <th>FECHA</th>
                <th>ESTADO ACTUAL</th>
                <th>CAMBIAR ESTADO</th>
                <th>DETALLE</th>
              </tr>
            </thead>

            <tbody>
              {loads.map((load) => (
                <tr key={load.id}>
                  <td data-label="ID de carga">
                    <strong className="load-id">{load.id}</strong>
                  </td>

                  <td data-label="Origen / destino">
                    <div className="load-route">
                      <span>{load.origin}</span>
                      <span className="load-route__destination">
                        {load.destination}
                      </span>
                    </div>
                  </td>

                  <td data-label="Mercadería">{load.cargo}</td>
                  <td data-label="Fecha">{formatDate(load.date)}</td>

                  <td data-label="Estado actual">
                    <LoadStatusBadge status={load.status} />
                  </td>

                  <td data-label="Cambiar estado">
                    <label
                      htmlFor={`status-${load.id}`}
                      className="sr-only"
                    >
                      Cambiar estado de la carga {load.id}
                    </label>

                    <select
                      id={`status-${load.id}`}
                      className="table-select"
                      value={load.status}
                      onChange={(event) =>
                        updateLoadStatus(load.id, event.target.value)
                      }
                    >
                      {loadStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td data-label="Detalle">
                    <Link
                      to={`/cargas/${load.id}`}
                      className="table-link"
                      aria-label={`Ver detalle de la carga ${load.id}`}
                    >
                      Ver detalle
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default Operaciones;
