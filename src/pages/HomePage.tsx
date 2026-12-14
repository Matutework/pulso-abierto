import { useRef, useState, type FormEvent } from 'react';
import SearchControls from '../components/SearchControls';
import StatusBanner from '../components/StatusBanner';
import CryptoList from '../components/CryptoList';
import { querySchema } from '../schemas/querySchema';
import { fetchAllCryptos } from '../services/cryptoService';
import type { AppStatus, CryptoDisplayItem, SimulationMode } from '../types/crypto';

function filterCryptos(items: CryptoDisplayItem[], term: string): CryptoDisplayItem[] {
  const normalized = term.trim().toLowerCase();
  return items.filter(
    (item) =>
      item.name.toLowerCase().includes(normalized) ||
      item.symbol.toLowerCase().includes(normalized)
  );
}

export default function HomePage() {
  const [searchText, setSearchText] = useState<string>('coin');
  const [simulationMode, setSimulationMode] = useState<SimulationMode>('normal');
  const [errorMsg, setErrorMsg] = useState<string | undefined>(undefined);

  const [status, setStatus] = useState<AppStatus>('initial');
  const [statusMessage, setStatusMessage] = useState<string>(
    'Ingresa un filtro (ej. "coin", "bit", "eth", "sol") y presiona "Consultar cotizaciones".'
  );
  const [cryptos, setCryptos] = useState<CryptoDisplayItem[]>([]);

  const requestIdRef = useRef<number>(0);

  async function executeQuery(validSearch: string, validMode: SimulationMode) {
    const currentId = ++requestIdRef.current;

    setStatus('loading');
    setStatusMessage('Consultando cotizaciones en CoinGecko...');

    try {
      const allData = await fetchAllCryptos(validMode);
      if (currentId !== requestIdRef.current) return;

      setCryptos(allData);

      const filtered = filterCryptos(allData, validSearch);

      if (filtered.length === 0) {
        setStatus('empty');
        setStatusMessage(`No se encontraron resultados para "${validSearch}".`);
      } else {
        setStatus('success');
        setStatusMessage(`Se encontraron ${filtered.length} cotizaciones.`);
      }
    } catch (error) {
      if (currentId !== requestIdRef.current) return;
      const detail = error instanceof Error ? error.message : 'Error al consultar la API.';
      setCryptos([]);
      setStatus('error');
      setStatusMessage(`No se pudieron obtener los datos: ${detail}`);
    }
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = querySchema.safeParse({ searchText, simulationMode });

    if (!parsed.success) {
      setErrorMsg(parsed.error.flatten().fieldErrors.searchText?.[0]);
      return;
    }

    setErrorMsg(undefined);
    executeQuery(parsed.data.searchText, parsed.data.simulationMode);
  }

  const visibleCryptos =
    searchText.trim().length >= 2 ? filterCryptos(cryptos, searchText) : cryptos;

  return (
    <>
      <SearchControls
        searchText={searchText}
        simulationMode={simulationMode}
        errorMsg={errorMsg}
        isLoading={status === 'loading'}
        onSearchTextChange={setSearchText}
        onSimulationModeChange={setSimulationMode}
        onSubmit={handleFormSubmit}
      />

      <StatusBanner
        status={status}
        message={statusMessage}
        onRetry={() => executeQuery(searchText.trim() || 'coin', simulationMode)}
      />

      <CryptoList items={visibleCryptos} />
    </>
  );
}