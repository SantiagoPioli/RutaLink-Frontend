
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
  return (
    <LoadsProvider>
      <BrowserRouter>
        <div className="app-layout">
          <Sidebar />

          <div className="app-main">
            <Navbar />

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
