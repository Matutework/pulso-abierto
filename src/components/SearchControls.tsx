import { FormEvent } from 'react';
import { SimulationMode } from '../types/crypto';

interface SearchControlsProps {
  searchText: string;
  simulationMode: SimulationMode;
  errorMsg?: string;
  isLoading: boolean;
  onSearchTextChange: (value: string) => void;
  onSimulationModeChange: (value: SimulationMode) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export default function SearchControls({
  searchText,
  simulationMode,
  errorMsg,
  isLoading,
  onSearchTextChange,
  onSimulationModeChange,
  onSubmit,
}: SearchControlsProps) {
  return (
    <section className="controls-section" aria-labelledby="controls-heading">
      <h2 id="controls-heading">Panel de consulta y filtrado</h2>
      <form className="query-form" onSubmit={onSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="search-input">Filtrar criptomoneda (mín. 2 caracteres):</label>
          <input
            id="search-input"
            type="text"
            value={searchText}
            onChange={(e) => onSearchTextChange(e.target.value)}
            placeholder="Ej. bit, eth, sol..."
            aria-invalid={Boolean(errorMsg)}
            className={errorMsg ? 'input-error' : ''}
          />
          {errorMsg && (
            <span className="field-error-msg" role="alert">
              {errorMsg}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="simulation-select">Escenario de consulta:</label>
          <select
            id="simulation-select"
            value={simulationMode}
            onChange={(e) => onSimulationModeChange(e.target.value as SimulationMode)}
          >
            <option value="normal">Consulta real (CoinGecko API)</option>
            <option value="empty">Simular estado vacío (Sin resultados)</option>
            <option value="error">Simular estado de error (Fallo de red)</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? 'Consultando...' : 'Consultar cotizaciones'}
          </button>
        </div>
      </form>
    </section>
  );
}