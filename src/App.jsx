
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import BolsaCargas from "./pages/BolsaCargas";
import CargaDetalle from "./pages/CargaDetalle";
import PublicarCarga from "./pages/PublicarCarga";
import Operaciones from "./pages/Operaciones";
import NoEncontrada from "./pages/NoEncontrada";
import { LoadsProvider } from "./context/LoadsContext";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function toggleMenu() {
    setIsMenuOpen((isOpen) => !isOpen);
  }

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  // Si se agranda la ventana, el menú móvil se cierra solo.
  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 701px)");

    function handleDesktopChange(event) {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    }

    desktopQuery.addEventListener("change", handleDesktopChange);

    return () => {
      desktopQuery.removeEventListener("change", handleDesktopChange);
    };
  }, []);

  return (
    <LoadsProvider>
      <BrowserRouter>
        <div className="app-layout">
          <Sidebar isOpen={isMenuOpen} onClose={closeMenu} />

          {isMenuOpen && (
            <button
              type="button"
              className="sidebar-overlay"
              aria-label="Cerrar menú de navegación"
              onClick={closeMenu}
            />
          )}

          <div className="app-main">
            <Navbar
              isMenuOpen={isMenuOpen}
              onMenuToggle={toggleMenu}
            />

            <Routes>
              <Route path="/" element={<Dashboard />} />

              <Route path="/cargas" element={<BolsaCargas />} />

              <Route path="/cargas/nueva" element={<PublicarCarga />} />

              <Route path="/cargas/:id" element={<CargaDetalle />} />

              <Route path="/operaciones" element={<Operaciones />} />

              <Route path="*" element={<NoEncontrada />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </LoadsProvider>
  );
}

export default App;
