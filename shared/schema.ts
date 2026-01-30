import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

export const destinations = pgTable("destinations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  featured: boolean("featured").default(false),
});

export const hotels = pgTable("hotels", {
  id: serial("id").primaryKey(),
  destinationId: integer("destination_id").references(() => destinations.id),
  name: text("name").notNull(),
  description: text("description").notNull(),
  location: text("location").notNull(),
  rating: integer("rating").default(5), // 1-5 stars
  imageUrl: text("image_url").notNull(),
  amenities: jsonb("amenities").$type<string[]>().default([]),
});

export const prices = pgTable("prices", {
  id: serial("id").primaryKey(),
  hotelId: integer("hotel_id").references(() => hotels.id),
  provider: text("provider").notNull(), // e.g., "Agoda", "Booking.com"
  price: integer("price").notNull(),
  currency: text("currency").default("KRW"),
  url: text("url").notNull(),
  isBestPrice: boolean("is_best_price").default(false),
});

// === SCHEMAS ===

export const insertDestinationSchema = createInsertSchema(destinations).omit({ id: true });
export const insertHotelSchema = createInsertSchema(hotels).omit({ id: true });
export const insertPriceSchema = createInsertSchema(prices).omit({ id: true });

// === TYPES ===

export type Destination = typeof destinations.$inferSelect;
export type InsertDestination = z.infer<typeof insertDestinationSchema>;

export type Hotel = typeof hotels.$inferSelect;
export type InsertHotel = z.infer<typeof insertHotelSchema>;

export type Price = typeof prices.$inferSelect;
export type InsertPrice = z.infer<typeof insertPriceSchema>;

// API Types
export type HotelWithPrices = Hotel & { prices: Price[] };
export type SearchParams = {
  query?: string;
  destinationId?: string;
  minPrice?: string;
  maxPrice?: string;
};
