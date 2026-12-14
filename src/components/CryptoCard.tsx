import { Link } from 'react-router-dom';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { CryptoDisplayItem } from '../types/crypto';

interface CryptoCardProps {
  item: CryptoDisplayItem;
}

export default function CryptoCard({ item }: CryptoCardProps) {
  const isFavorite = useFavoritesStore((state) => state.favorites.includes(item.id));
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(item.priceUsd);

  return (
    <article className={`crypto-card ${isFavorite ? 'is-favorite' : ''}`}>
      <div className="crypto-header">
        <h3 className="crypto-name">
          {item.name} {isFavorite ? '★' : ''}
        </h3>
        <span className="crypto-symbol">{item.symbol}</span>
      </div>

      <p className="crypto-price">{formattedPrice}</p>
      <p className="crypto-meta">Red: {item.network}</p>

      <div className="card-actions">
        <Link to={`/criptomonedas/${item.id}`} className="btn-link">
          Ver detalle
        </Link>
        <button
          type="button"
          className="btn-secondary"
          aria-pressed={isFavorite}
          onClick={() => toggleFavorite(item.id)}
        >
          {isFavorite ? 'Quitar favorito' : 'Agregar a favoritos'}
        </button>
      </div>
    </article>
  );
}