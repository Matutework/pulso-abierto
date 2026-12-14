import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="detail-card">
      <h2>404 – Página no encontrada</h2>
      <p>La ruta ingresada no existe en Pulso Abierto.</p>
      <div>
        <Link to="/" className="btn-link">
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}