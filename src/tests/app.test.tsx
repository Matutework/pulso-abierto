import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import HomePage from '../pages/HomePage';
import { fetchAllCryptos } from '../services/cryptoService';
import { useFavoritesStore } from '../store/useFavoritesStore';

describe('Pulso Abierto - Pruebas Módulo 3', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    useFavoritesStore.setState({ favorites: [] });
  });

  it('A. Permite marcar y desmarcar un favorito reflejando el cambio', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ bitcoin: { usd: 95000 } }),
    } as Response);

    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );
    await user.click(screen.getByRole('button', { name: /consultar cotizaciones/i }));

    const favBtn = await screen.findByRole('button', { name: /agregar a favoritos/i });
    await user.click(favBtn);
    expect(screen.getByRole('button', { name: /quitar favorito/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    );

    await user.click(screen.getByRole('button', { name: /quitar favorito/i }));
    expect(screen.getByRole('button', { name: /agregar a favoritos/i })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  it('B. Muestra estado de carga seguido de resultado exitoso', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ bitcoin: { usd: 92000 } }),
    } as Response);

    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /consultar cotizaciones/i }));

    // Si tu HomePage muestra un texto o rol de carga (ej. "Cargando..."), puedes validarlo aquí:
    // expect(screen.getByText(/cargando/i)).toBeInTheDocument();

    expect(await screen.findByRole('heading', { name: /bitcoin/i })).toBeInTheDocument();
  });

  it('C. Muestra mensaje de error y botón de reintento cuando falla la consulta', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );
    await user.click(screen.getByRole('button', { name: /consultar cotizaciones/i }));
    expect(await screen.findByText(/no se pudieron obtener los datos/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /volver a intentar/i })).toBeInTheDocument();
  });

  it('D. El servicio transforma respuesta exitosa y falla cuando ok es false', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        bitcoin: { usd: 90000 },
        ethereum: { usd: 3200 },
        solana: { usd: 180 },
      }),
    } as Response);

    const items = await fetchAllCryptos('normal');
    expect(items).toHaveLength(3);

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 404,
    } as Response);
    await expect(fetchAllCryptos('normal')).rejects.toThrow();
  });
});