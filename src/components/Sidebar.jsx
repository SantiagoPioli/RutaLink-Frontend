
import {
  LayoutDashboard,
  Truck,
  PlusCircle,
  ClipboardList,
  Settings,
  CircleHelp,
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

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__logo">
          <Truck size={24} />
        </div>

        <div>
          <h1>RutaLink</h1>
          <span>Logística inteligente</span>
        </div>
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
                className={({ isActive }) =>
                  `sidebar__link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="sidebar__bottom">
        <a href="#" className="sidebar__link">
          <CircleHelp size={19} />
          <span>Ayuda y soporte</span>
        </a>

        <a href="#" className="sidebar__link">
          <Settings size={19} />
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
