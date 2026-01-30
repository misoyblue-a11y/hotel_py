import { db } from "./db";
import {
  hotels, destinations, prices,
  type Hotel, type InsertHotel, type Destination, type InsertDestination, type Price, type InsertPrice
} from "@shared/schema";
import { eq, ilike, and, gte, lte, sql } from "drizzle-orm";

export interface IStorage {
  getDestinations(): Promise<Destination[]>;
  getDestination(id: number): Promise<Destination | undefined>;
  getHotels(params: { query?: string; destinationId?: string }): Promise<(Hotel & { prices: Price[] })[]>;
  getHotel(id: number): Promise<(Hotel & { prices: Price[] }) | undefined>;
  
  // Seeding/Creation
  createDestination(dest: InsertDestination): Promise<Destination>;
  createHotel(hotel: InsertHotel): Promise<Hotel>;
  createPrice(price: InsertPrice): Promise<Price>;
}

export class DatabaseStorage implements IStorage {
  async getDestinations(): Promise<Destination[]> {
    return await db.select().from(destinations);
  }

  async getDestination(id: number): Promise<Destination | undefined> {
    const [dest] = await db.select().from(destinations).where(eq(destinations.id, id));
    return dest;
  }

  async getHotels({ query, destinationId }: { query?: string; destinationId?: string }): Promise<(Hotel & { prices: Price[] })[]> {
    let conditions = [];
    
    if (query) {
      conditions.push(ilike(hotels.name, `%${query}%`));
    }
    
    if (destinationId) {
      conditions.push(eq(hotels.destinationId, parseInt(destinationId)));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    
    const hotelResults = await db.select().from(hotels).where(whereClause);
    
    // Fetch prices for these hotels (could be optimized with join, but this is simpler for types)
    const result: (Hotel & { prices: Price[] })[] = [];
    
    for (const hotel of hotelResults) {
      const hotelPrices = await db.select().from(prices).where(eq(prices.hotelId, hotel.id));
      result.push({ ...hotel, prices: hotelPrices });
    }
    
    return result;
  }

  async getHotel(id: number): Promise<(Hotel & { prices: Price[] }) | undefined> {
    const [hotel] = await db.select().from(hotels).where(eq(hotels.id, id));
    if (!hotel) return undefined;

    const hotelPrices = await db.select().from(prices).where(eq(prices.hotelId, id));
    return { ...hotel, prices: hotelPrices };
  }

  async createDestination(dest: InsertDestination): Promise<Destination> {
    const [newDest] = await db.insert(destinations).values(dest).returning();
    return newDest;
  }

  async createHotel(hotel: InsertHotel): Promise<Hotel> {
    const [newHotel] = await db.insert(hotels).values(hotel).returning();
    return newHotel;
  }

  async createPrice(price: InsertPrice): Promise<Price> {
    const [newPrice] = await db.insert(prices).values(price).returning();
    return newPrice;
  }
}

export const storage = new DatabaseStorage();
