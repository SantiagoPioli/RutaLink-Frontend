
const statusClasses = {
  "Buscando transporte": "buscando-transporte",
  "Transportista asignado": "transportista-asignado",
  "En tránsito": "en-transito",
  Entregado: "entregado",
};

function LoadStatusBadge({ status }) {
  const statusClass =
    statusClasses[status] || "buscando-transporte";

  return (
    <span className={`status status--${statusClass}`}>
      {status}
    </span>
  );
}

export default LoadStatusBadge;
