import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

// Types derived from schema
export type Hotel = z.infer<typeof api.hotels.get.responses[200]>;
export type Destination = z.infer<typeof api.destinations.get.responses[200]>;
export type SearchInput = z.infer<typeof api.hotels.search.input>;

export function useHotels(params?: { query?: string; destinationId?: string }) {
  const url = params 
    ? buildUrl(api.hotels.list.path) + `?${new URLSearchParams(params as Record<string, string>).toString()}`
    : api.hotels.list.path;

  return useQuery({
    queryKey: [api.hotels.list.path, params],
    queryFn: async () => {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch hotels");
      return api.hotels.list.responses[200].parse(await res.json());
    },
  });
}

export function useHotel(id: number) {
  return useQuery({
    queryKey: [api.hotels.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.hotels.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch hotel");
      return api.hotels.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useDestinations() {
  return useQuery({
    queryKey: [api.destinations.list.path],
    queryFn: async () => {
      const res = await fetch(api.destinations.list.path);
      if (!res.ok) throw new Error("Failed to fetch destinations");
      return api.destinations.list.responses[200].parse(await res.json());
    },
  });
}

export function useDestination(id: number) {
  return useQuery({
    queryKey: [api.destinations.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.destinations.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch destination");
      return api.destinations.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useSearchHotels() {
  return useMutation({
    mutationFn: async (data: SearchInput) => {
      const res = await fetch(api.hotels.search.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Search failed");
      return api.hotels.search.responses[200].parse(await res.json());
    },
  });
}
