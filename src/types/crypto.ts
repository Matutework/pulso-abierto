export type CryptoId = 'bitcoin' | 'ethereum' | 'solana';
export type SimulationMode = 'normal' | 'empty' | 'error';
export type AppStatus = 'initial' | 'loading' | 'success' | 'empty' | 'error';

export interface CryptoCatalogItem {
  id: CryptoId;
  name: string;
  symbol: string;
  network: string;
  description: string;
}

export interface CryptoDisplayItem extends CryptoCatalogItem {
  priceUsd: number;
}

export interface CoinGeckoApiResponse {
  bitcoin?: { usd: number };
  ethereum?: { usd: number };
  solana?: { usd: number };
}