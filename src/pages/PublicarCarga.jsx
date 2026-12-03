import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useLoads } from "../context/LoadsContext";
import { getTodayISO } from "../utils/date";

const truckOptions = [
  "Camión con acoplado",
  "Semi",
  "Equipo refrigerado",
  "Camión chico",
];

function createEmptyForm() {
  return {
    origin: "",
    destination: "",
    cargo: "",
    truck: truckOptions[0],
    date: getTodayISO(),
    weight: "",
    company: "",
    description: "",
  };
}

function generateLoadId(loads) {
  const numbers = loads.map(
    (load) => Number(String(load.id).replace(/\D/g, "")) || 0
  );

  const nextNumber = Math.max(0, ...numbers) + 1;
  return `RL-${String(nextNumber).padStart(3, "0")}`;
}

function PublicarCarga() {
  const { loads, addLoad } = useLoads();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(createEmptyForm);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: "",
    }));
  }

  function validateForm() {
    const newErrors = {};
    const origin = formData.origin.trim();
    const destination = formData.destination.trim();

    if (!origin) {
      newErrors.origin = "Ingresá la ciudad de origen.";
    }

    if (!destination) {
      newErrors.destination = "Ingresá la ciudad de destino.";
    }

    if (
      origin &&
      destination &&
      origin.toLowerCase() === destination.toLowerCase()
    ) {
      newErrors.destination = "El destino debe ser diferente del origen.";
    }

    if (!formData.cargo.trim()) {
      newErrors.cargo = "Ingresá la mercadería que se va a transportar.";
    }

    if (!formData.date) {
      newErrors.date = "Seleccioná una fecha de carga.";
    } else if (formData.date < getTodayISO()) {
      newErrors.date = "La fecha no puede ser anterior a hoy.";
    }

    if (!formData.weight) {
      newErrors.weight = "Ingresá el peso de la carga.";
    } else if (Number(formData.weight) <= 0) {
      newErrors.weight = "El peso debe ser mayor que cero.";
    }

    if (!formData.company.trim()) {
      newErrors.company = "Ingresá la empresa que publica la carga.";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newLoad = {
      id: generateLoadId(loads),
      origin: formData.origin.trim(),
      destination: formData.destination.trim(),
      cargo: formData.cargo.trim(),
      truck: formData.truck,
      date: formData.date,
      weight: `${Number(formData.weight)} t`,
      distance: "A calcular",
      company: formData.company.trim(),
      status: "Buscando transporte",
      description:
        formData.description.trim() || "Sin descripción adicional.",
    };

    addLoad(newLoad);
    navigate(`/cargas/${newLoad.id}`, {
      state: { created: true },
    });
  }

  return (
    <main className="dashboard">
      <section className="dashboard__welcome">
        <div>
          <h1>Publicar carga</h1>
          <p>
            Completá los datos de la carga para que los transportistas
            puedan encontrarla.
          </p>
        </div>
      </section>

      <section className="form-card" aria-labelledby="form-title">
        <h2 id="form-title">Datos de la carga</h2>
        <p className="form-note">
          Los campos marcados con * son obligatorios. Los datos se guardan
          localmente en este navegador.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="origin">Origen *</label>
              <input
                id="origin"
                name="origin"
                type="text"
                value={formData.origin}
                onChange={handleChange}
                placeholder="Ej.: Córdoba, Córdoba"
                aria-invalid={Boolean(errors.origin)}
                aria-describedby={errors.origin ? "origin-error" : undefined}
                required
              />
              {errors.origin && (
                <p className="form-error" id="origin-error" role="alert">
                  {errors.origin}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="destination">Destino *</label>
              <input
                id="destination"
                name="destination"
                type="text"
                value={formData.destination}
                onChange={handleChange}
                placeholder="Ej.: Rosario, Santa Fe"
                aria-invalid={Boolean(errors.destination)}
                aria-describedby={
                  errors.destination ? "destination-error" : undefined
                }
                required
              />
              {errors.destination && (
                <p
                  className="form-error"
                  id="destination-error"
                  role="alert"
                >
                  {errors.destination}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="cargo">Mercadería *</label>
              <input
                id="cargo"
                name="cargo"
                type="text"
                value={formData.cargo}
                onChange={handleChange}
                placeholder="Ej.: Maíz a granel"
                aria-invalid={Boolean(errors.cargo)}
                aria-describedby={errors.cargo ? "cargo-error" : undefined}
                required
              />
              {errors.cargo && (
                <p className="form-error" id="cargo-error" role="alert">
                  {errors.cargo}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="truck">Vehículo solicitado *</label>
              <select
                id="truck"
                name="truck"
                value={formData.truck}
                onChange={handleChange}
                required
              >
                {truckOptions.map((truck) => (
                  <option key={truck} value={truck}>
                    {truck}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="date">Fecha de carga *</label>
              <input
                id="date"
                name="date"
                type="date"
                value={formData.date}
                min={getTodayISO()}
                onChange={handleChange}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? "date-error" : undefined}
                required
              />
              {errors.date && (
                <p className="form-error" id="date-error" role="alert">
                  {errors.date}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="weight">Peso aproximado (toneladas) *</label>
              <input
                id="weight"
                name="weight"
                type="number"
                min="0.1"
                step="0.1"
                value={formData.weight}
                onChange={handleChange}
                placeholder="Ej.: 25"
                aria-invalid={Boolean(errors.weight)}
                aria-describedby={
                  errors.weight ? "weight-error" : undefined
                }
                required
              />
              {errors.weight && (
                <p className="form-error" id="weight-error" role="alert">
                  {errors.weight}
                </p>
              )}
            </div>

            <div className="form-field form-field--full">
              <label htmlFor="company">Empresa publicadora *</label>
              <input
                id="company"
                name="company"
                type="text"
                value={formData.company}
                onChange={handleChange}
                placeholder="Ej.: Agro San Francisco S.A."
                aria-invalid={Boolean(errors.company)}
                aria-describedby={
                  errors.company ? "company-error" : undefined
                }
                required
              />
              {errors.company && (
                <p className="form-error" id="company-error" role="alert">
                  {errors.company}
                </p>
              )}
            </div>

            <div className="form-field form-field--full">
              <label htmlFor="description">
                Descripción adicional (opcional)
              </label>
              <textarea
                id="description"
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder="Indicá requisitos, horarios de carga o cuidados especiales."
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="button button--primary">
              Publicar carga
            </button>

            <Link to="/cargas" className="button button--secondary">
              Cancelar
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}

export default PublicarCarga;
