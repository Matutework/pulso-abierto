import { NavLink, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CryptoDetailPage from './pages/CryptoDetailPage';
import NotFoundPage from './pages/NotFoundPage';
import { useFavoritesStore } from './store/useFavoritesStore';

export default function App() {
  const favoritesCount = useFavoritesStore((state) => state.favorites.length);

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <div>
            <h1>Pulso Abierto</h1>
            <p className="subtitle">
              Monitor de criptomonedas en USD – Favoritos guardados: {favoritesCount}
            </p>
          </div>
          <nav className="main-nav" aria-label="Navegación principal">
            <NavLink to="/" end className="nav-link">
              Consulta
            </NavLink>
            <NavLink to="/criptomonedas/bitcoin" className="nav-link">
              Detalle Bitcoin
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/criptomonedas/:id" element={<CryptoDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>Alumno: Franco Mateo Benjamín – Instituto Teclab (Programación Web – Módulo 3)</p>
        </div>
      </footer>
    </>
  );
}