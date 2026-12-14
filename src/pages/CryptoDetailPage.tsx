import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import StatusBanner from '../components/StatusBanner';
import { fetchSingleCrypto, isValidCryptoId } from '../services/cryptoService';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { AppStatus, CryptoDisplayItem } from '../types/crypto';

export default function CryptoDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [status, setStatus] = useState<AppStatus>('loading');
  const [message, setMessage] = useState<string>('Cargando detalle del activo...');
  const [crypto, setCrypto] = useState<CryptoDisplayItem | null>(null);
  const [reloadCount, setReloadCount] = useState<number>(0);

  const validId = isValidCryptoId(id) ? id : undefined;
  const isFavorite = useFavoritesStore((state) =>
    validId ? state.favorites.includes(validId) : false
  );
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  useEffect(() => {
    let cancelled = false;

    if (!validId) {
      setStatus('error');
      setMessage(`El identificador "${id ?? ''}" no es válido.`);
      setCrypto(null);
      return;
    }

    setStatus('loading');
    setMessage('Obteniendo cotización actualizada desde CoinGecko...');

    fetchSingleCrypto(validId)
      .then((item) => {
        if (cancelled) return;
        setCrypto(item);
        setStatus('success');
        setMessage(`Detalle actualizado para ${item.name}.`);
      })
      .catch((error) => {
        if (cancelled) return;
        const detail = error instanceof Error ? error.message : 'Error al cargar.';
        setCrypto(null);
        setStatus('error');
        setMessage(`No se pudo cargar el detalle: ${detail}`);
      });

    return () => {
      cancelled = true;
    };
  }, [validId, id, reloadCount]);

  return (
    <>
      <StatusBanner
        status={status}
        message={message}
        onRetry={() => setReloadCount((c) => c + 1)}
      />

      {crypto && (
        <article className={`detail-card ${isFavorite ? 'is-favorite' : ''}`}>
          <div className="crypto-header">
            <h2>
              {crypto.name} ({crypto.symbol}) {isFavorite ? '★' : ''}
            </h2>
            <span className="crypto-symbol">ID: {crypto.id}</span>
          </div>

          <p className="crypto-price">
            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
              crypto.priceUsd
            )}{' '}
            USD
          </p>

          <ul className="detail-list">
            <li>
              <strong>Red principal:</strong> {crypto.network}
            </li>
            <li>
              <strong>Descripción:</strong> {crypto.description}
            </li>
          </ul>

          <div className="card-actions">
            <button
              type="button"
              className="btn-secondary"
              aria-pressed={isFavorite}
              onClick={() => toggleFavorite(crypto.id)}
            >
              {isFavorite ? 'Quitar de favoritos' : 'Marcar como favorito'}
            </button>
            <Link to="/" className="btn-link">
              Volver al listado
            </Link>
          </div>
        </article>
      )}
    </>
  );
}