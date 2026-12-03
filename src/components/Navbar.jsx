
import { useState } from "react";
import { Search, Bell } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const pageNames = {
  "/": "Dashboard",
  "/cargas": "Bolsa de cargas",
  "/cargas/nueva": "Publicar carga",
  "/operaciones": "Mis operaciones",
};

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  const currentPage =
    pageNames[location.pathname] ||
    (location.pathname.startsWith("/cargas/")
      ? "Detalle de carga"
      : "Página no encontrada");

  function handleSearch(event) {
    event.preventDefault();

    const query = searchText.trim();
    navigate(query ? `/cargas?q=${encodeURIComponent(query)}` : "/cargas");
  }

  return (
    <header className="navbar">
      <nav className="navbar__breadcrumb" aria-label="Migas de pan">
        <span>Panel de gestión</span>
        <span aria-hidden="true">/</span>
        <strong aria-current="page">{currentPage}</strong>
      </nav>

      <div className="navbar__actions">
        <form
          className="navbar__search"
          role="search"
          onSubmit={handleSearch}
        >
          <Search size={18} aria-hidden="true" />

          <label htmlFor="navbar-search" className="sr-only">
            Buscar cargas
          </label>

          <input
            id="navbar-search"
            type="search"
            placeholder="Buscar cargas..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </form>

        <button
          className="navbar__notification"
          type="button"
          aria-label="Notificaciones"
        >
          <Bell size={20} aria-hidden="true" />
          <span className="notification-dot" aria-hidden="true"></span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
