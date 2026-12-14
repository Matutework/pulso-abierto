import { z } from 'zod';

export const querySchema = z.object({
  searchText: z
    .string()
    .transform((val) => val.trim())
    .refine((val) => val.length >= 2, {
      message: 'Ingresa al menos 2 caracteres válidos para filtrar.',
    }),
  simulationMode: z.enum(['normal', 'empty', 'error']),
});