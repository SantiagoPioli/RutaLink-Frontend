
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, MapPin, Truck } from "lucide-react";

import LoadStatusBadge from "../components/LoadStatusBadge";
import { useLoads } from "../context/LoadsContext";
import { loadStatuses } from "../data/mockData";
import { formatDate } from "../utils/date";

function BolsaCargas() {
  const { loads } = useLoads();
  const [searchParams, setSearchParams] = useSearchParams();

  const query = (searchParams.get("q") || "").trim();
  const statusFilter = searchParams.get("estado") || "";

  const filteredLoads = loads.filter((load) => {
    const searchableText = [
      load.id,
      load.origin,
      load.destination,
      load.cargo,
      load.company,
    ]
      .join(" ")
      .toLowerCase();

    const matchesQuery =
      query === "" || searchableText.includes(query.toLowerCase());

    const matchesStatus =
      statusFilter === "" || load.status === statusFilter;

    return matchesQuery && matchesStatus;
  });

  function updateFilter(name, value) {
    setSearchParams(
      (currentParams) => {
        const nextParams = new URLSearchParams(currentParams);

        if (value) {
          nextParams.set(name, value);
        } else {
          nextParams.delete(name);
        }

        return nextParams;
      },
      { replace: true }
    );
  }

  function clearFilters() {
    setSearchParams({}, { replace: true });
  }

  const hasFilters = query !== "" || statusFilter !== "";

  return (
    <main className="dashboard">
      <section className="dashboard__welcome">
        <div>
          <h1>Bolsa de cargas</h1>
          <p>
            Explorá las cargas publicadas y filtrá por origen, destino,
            mercadería o estado.
          </p>
        </div>

        <Link to="/cargas/nueva" className="dashboard__publish-btn">
          + Publicar carga
        </Link>
      </section>

      <section className="filters" aria-labelledby="filters-title">
        <h2 id="filters-title" className="sr-only">
          Filtros de búsqueda
        </h2>

        <div className="filters__fields">
          <div className="form-field">
            <label htmlFor="load-search">Buscar carga</label>
            <input
              id="load-search"
              type="search"
              value={query}
              onChange={(event) => updateFilter("q", event.target.value)}
              placeholder="Origen, destino, mercadería o ID"
            />
          </div>

          <div className="form-field">
            <label htmlFor="status-filter">Estado</label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(event) =>
                updateFilter("estado", event.target.value)
              }
            >
              <option value="">Todos los estados</option>

              {loadStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="button button--secondary"
            onClick={clearFilters}
            disabled={!hasFilters}
          >
            Limpiar filtros
          </button>
        </div>
      </section>

      <section className="loads-section" aria-labelledby="results-title">
        <div className="results-header">
          <div>
            <h2 id="results-title">Cargas publicadas</h2>
            <p aria-live="polite">
              {filteredLoads.length} de {loads.length} cargas
            </p>
          </div>
        </div>

        {filteredLoads.length > 0 ? (
          <div className="loads-grid">
            {filteredLoads.map((load) => (
              <article key={load.id} className="load-card">
                <div className="load-card__header">
                  <strong className="load-id">{load.id}</strong>
                  <LoadStatusBadge status={load.status} />
                </div>

                <div className="load-card__route">
                  <span className="load-card__route-row">
                    <MapPin size={16} aria-hidden="true" />
                    {load.origin}
                  </span>

                  <span className="load-card__route-row load-card__route-row--destination">
                    <MapPin size={16} aria-hidden="true" />
                    {load.destination}
                  </span>
                </div>

                <dl className="load-card__meta">
                  <div>
                    <dt>Mercadería</dt>
                    <dd>{load.cargo}</dd>
                  </div>

                  <div>
                    <dt>Vehículo</dt>
                    <dd>{load.truck}</dd>
                  </div>

                  <div>
                    <dt>Fecha de carga</dt>
                    <dd>{formatDate(load.date)}</dd>
                  </div>

                  <div>
                    <dt>Peso</dt>
                    <dd>{load.weight || "A convenir"}</dd>
                  </div>
                </dl>

                <div className="load-card__footer">
                  <span className="load-card__company">
                    <Truck size={15} aria-hidden="true" />
                    {load.company || "Empresa publicadora"}
                  </span>

                  <Link
                    to={`/cargas/${load.id}`}
                    className="button button--primary button--small"
                  >
                    Ver detalle
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No encontramos cargas</h3>
            <p>
              Probá con otra búsqueda o quitá los filtros aplicados.
            </p>
            <button
              type="button"
              className="button button--primary"
              onClick={clearFilters}
            >
              Ver todas las cargas
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default BolsaCargas;
