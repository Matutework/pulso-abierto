import { CryptoDisplayItem } from '../types/crypto';
import CryptoCard from './CryptoCard';

interface CryptoListProps {
  items: CryptoDisplayItem[];
}

export default function CryptoList({ items }: CryptoListProps) {
  return (
    <section aria-labelledby="results-heading">
      <div className="results-header">
        <h2 id="results-heading">Cotizaciones en USD</h2>
        <span className="results-count">
          Mostrando {items.length} {items.length === 1 ? 'resultado' : 'resultados'}
        </span>
      </div>

      {items.length > 0 && (
        <div className="cards-grid">
          {items.map((item) => (
            <CryptoCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}