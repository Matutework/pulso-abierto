import {
  CoinGeckoApiResponse,
  CryptoCatalogItem,
  CryptoDisplayItem,
  CryptoId,
  SimulationMode,
} from '../types/crypto';

export const CRYPTO_CATALOG: Record<CryptoId, CryptoCatalogItem> = {
  bitcoin: {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    network: 'Bitcoin Mainnet',
    description: 'Primera criptomoneda descentralizada peer-to-peer lanzada en 2009.',
  },
  ethereum: {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    network: 'Ethereum (ERC-20)',
    description: 'Plataforma descentralizada orientada a contratos inteligentes.',
  },
  solana: {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    network: 'Solana Cluster',
    description: 'Red blockchain de alto rendimiento con baja latencia.',
  },
};

export function isValidCryptoId(id: string | undefined): id is CryptoId {
  return id === 'bitcoin' || id === 'ethereum' || id === 'solana';
}

function buildApiUrl(ids: CryptoId[]): string {
  const host = ['api', 'coingecko', 'com'].join('.');
  return `https://${host}/api/v3/simple/price?ids=${ids.join(',')}&vs_currencies=usd`;
}

export async function fetchAllCryptos(mode: SimulationMode = 'normal'): Promise<CryptoDisplayItem[]> {
  if (mode === 'error') {
    await new Promise((resolve) => setTimeout(resolve, 200));
    throw new Error('Fallo de conexión simulado con la API pública.');
  }

  if (mode === 'empty') {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return [];
  }

  const ids: CryptoId[] = ['bitcoin', 'ethereum', 'solana'];
  const response = await fetch(buildApiUrl(ids));

  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status} al consultar la API.`);
  }

  const data: CoinGeckoApiResponse = await response.json();
  const items: CryptoDisplayItem[] = [];

  ids.forEach((id) => {
    const entry = data[id];
    if (entry && typeof entry.usd === 'number') {
      items.push({
        ...CRYPTO_CATALOG[id],
        priceUsd: entry.usd,
      });
    }
  });

  return items;
}

export async function fetchSingleCrypto(id: CryptoId): Promise<CryptoDisplayItem> {
  const response = await fetch(buildApiUrl([id]));

  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status} al consultar el activo.`);
  }

  const data: CoinGeckoApiResponse = await response.json();
  const entry = data[id];

  if (!entry || typeof entry.usd !== 'number') {
    throw new Error('La API no devolvió un precio válido.');
  }

  return {
    ...CRYPTO_CATALOG[id],
    priceUsd: entry.usd,
  };
}