import { z } from 'zod';
import { insertHotelSchema, insertPriceSchema, insertDestinationSchema, hotels, destinations, prices } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  hotels: {
    list: {
      method: 'GET' as const,
      path: '/api/hotels',
      input: z.object({
        query: z.string().optional(),
        destinationId: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof hotels.$inferSelect & { prices: typeof prices.$inferSelect[] }>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/hotels/:id',
      responses: {
        200: z.custom<typeof hotels.$inferSelect & { prices: typeof prices.$inferSelect[] }>(),
        404: errorSchemas.notFound,
      },
    },
    search: { // Crawling trigger simulation
      method: 'POST' as const,
      path: '/api/hotels/search',
      input: z.object({
        location: z.string(),
        checkIn: z.string(),
        checkOut: z.string(),
      }),
      responses: {
        200: z.array(z.custom<typeof hotels.$inferSelect>()),
      },
    }
  },
  destinations: {
    list: {
      method: 'GET' as const,
      path: '/api/destinations',
      responses: {
        200: z.array(z.custom<typeof destinations.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/destinations/:id',
      responses: {
        200: z.custom<typeof destinations.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
