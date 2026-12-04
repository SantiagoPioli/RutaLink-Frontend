
import { useEffect } from "react";
import {
  LayoutDashboard,
  Truck,
  PlusCircle,
  ClipboardList,
  Settings,
  CircleHelp,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menuItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    label: "Bolsa de cargas",
    icon: Truck,
    path: "/cargas",
  },
  {
    label: "Publicar carga",
    icon: PlusCircle,
    path: "/cargas/nueva",
  },
  {
    label: "Mis operaciones",
    icon: ClipboardList,
    path: "/operaciones",
  },
];

function Sidebar({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <aside
      id="main-sidebar"
      className={`sidebar ${isOpen ? "sidebar--open" : ""}`}
    >
      <div className="sidebar__brand">
        <div className="sidebar__logo">
          <Truck size={24} aria-hidden="true" />
        </div>

        <div>
          <h1>RutaLink</h1>
          <span>Logística inteligente</span>
        </div>

        <button
          type="button"
          className="sidebar__close"
          aria-label="Cerrar menú de navegación"
          onClick={onClose}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="sidebar__section">
        <span className="sidebar__section-title">MENU PRINCIPAL</span>

        <nav className="sidebar__nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.label}
                to={item.path}
                end={item.path === "/"}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar__link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="sidebar__bottom">
        <a href="#" className="sidebar__link" onClick={onClose}>
          <CircleHelp size={19} aria-hidden="true" />
          <span>Ayuda y soporte</span>
        </a>

        <a href="#" className="sidebar__link" onClick={onClose}>
          <Settings size={19} aria-hidden="true" />
          <span>Configuración</span>
        </a>

        <div className="sidebar__profile">
          <div className="sidebar__avatar">JP</div>
          <div className="sidebar__profile-info">
            <strong>Juan Pérez</strong>
            <span>Empresa transportista</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
