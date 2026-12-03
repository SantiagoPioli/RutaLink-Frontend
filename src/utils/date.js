
// Convierte una fecha ISO (2026-12-02) al formato que se muestra en la app.
// Si la fecha ya viene con barras, se devuelve tal cual.
export function formatDate(value) {
  if (!value || !value.includes("-")) {
    return value || "Sin fecha";
  }

  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

// Devuelve la fecha de hoy en formato ISO para usarla como mínimo en el formulario.
export function getTodayISO() {
  return new Date().toISOString().slice(0, 10);
}
