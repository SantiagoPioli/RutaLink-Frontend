
import { ArrowUpRight, ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

import { dashboardStats } from "../data/mockData";
import { useLoads } from "../context/LoadsContext";
import { formatDate } from "../utils/date";
import LoadStatusBadge from "../components/LoadStatusBadge";
import StatCard from "../components/StatCard";

function Dashboard() {
  const { loads } = useLoads();
  const recentLoads = loads.slice(0, 5);

  return (
    <main className="dashboard">
      <section className="dashboard__welcome">
        <div>
          <h1>¡Buen día, Juan!</h1>
          <p>Este es el resumen de tu actividad logística.</p>
        </div>

        <Link to="/cargas/nueva" className="dashboard__publish-btn">
          + Publicar nueva carga
        </Link>
      </section>

      <section className="dashboard__stats" aria-label="Resumen de actividad">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </section>

      <section className="dashboard__loads" aria-labelledby="recent-loads-title">
        <div className="dashboard__section-header">
          <div>
            <h2 id="recent-loads-title">Cargas recientes</h2>
            <p>Seguimiento de tus últimas operaciones</p>
          </div>

          <Link to="/cargas" className="dashboard__view-all">
            Ver todas
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="loads-table-wrapper">
          <table className="loads-table">
            <thead>
              <tr>
                <th scope="col">ID DE CARGA</th>
                <th scope="col">ORIGEN / DESTINO</th>
                <th scope="col">MERCADERÍA</th>
                <th scope="col">VEHÍCULO</th>
                <th scope="col">FECHA</th>
                <th scope="col">ESTADO</th>
                <th scope="col">
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>

            <tbody>
              {recentLoads.length > 0 ? (
                recentLoads.map((load) => (
                  <tr key={load.id}>
                    <td data-label="ID de carga">
                      <strong className="load-id">{load.id}</strong>
                    </td>

                    <td data-label="Origen / destino">
                      <div className="load-route">
                        <span>
                          <MapPin size={14} aria-hidden="true" />
                          {load.origin}
                        </span>

                        <span className="load-route__destination">
                          {load.destination}
                        </span>
                      </div>
                    </td>

                    <td data-label="Mercadería">{load.cargo}</td>
                    <td data-label="Vehículo">{load.truck}</td>
                    <td data-label="Fecha">{formatDate(load.date)}</td>

                    <td data-label="Estado">
                      <LoadStatusBadge status={load.status} />
                    </td>

                    <td data-label="Acciones">
                      <Link
                        to={`/cargas/${load.id}`}
                        className="load-action"
                        aria-label={`Ver detalle de la carga ${load.id}`}
                      >
                        <ArrowRight size={17} aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">
                    Todavía no hay cargas publicadas.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
