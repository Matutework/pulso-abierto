import { AppStatus } from '../types/crypto';

interface StatusBannerProps {
  status: AppStatus;
  message: string;
  onRetry: () => void;
}

const BADGE_TEXT: Record<AppStatus, string> = {
  initial: 'ESTADO: INICIAL',
  loading: 'ESTADO: CARGANDO',
  success: 'ESTADO: RESULTADO EXITOSO',
  empty: 'ESTADO: SIN RESULTADOS',
  error: 'ESTADO: ERROR',
};

export default function StatusBanner({ status, message, onRetry }: StatusBannerProps) {
  return (
    <section aria-live="polite">
      <div className={`status-box status-${status}`} role="status">
        <span className="status-badge">{BADGE_TEXT[status]}</span>
        <p>{message}</p>
        {status === 'error' && (
          <button type="button" className="btn-retry" onClick={onRetry}>
            Volver a intentar
          </button>
        )}
      </div>
    </section>
  );
}