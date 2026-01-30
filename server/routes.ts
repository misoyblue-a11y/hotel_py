import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { hotels } from "@shared/schema";

async function seedDatabase() {
  const existingDestinations = await storage.getDestinations();
  if (existingDestinations.length > 0) return;

  console.log("Seeding database...");

  // 1. Destinations
  const seoul = await storage.createDestination({
    name: "Seoul, South Korea",
    description: "Dynamic fusion of ancient palaces and futuristic skyscrapers.",
    imageUrl: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&q=80",
    featured: true
  });

  const paris = await storage.createDestination({
    name: "Paris, France",
    description: "The city of lights, love, and world-class art.",
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80",
    featured: true
  });
  
  const tokyo = await storage.createDestination({
    name: "Tokyo, Japan",
    description: "A neon-lit mix of pop culture and tradition.",
    imageUrl: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80",
    featured: true
  });

  const nyc = await storage.createDestination({
    name: "New York, USA",
    description: "The city that never sleeps.",
    imageUrl: "https://images.unsplash.com/photo-1496442226666-8d4a0e62e6e9?auto=format&fit=crop&q=80",
    featured: false
  });

  // 2. Hotels (Seoul)
  const signiel = await storage.createHotel({
    destinationId: seoul.id,
    name: "Signiel Seoul",
    description: "Luxury hotel located in the Lotte World Tower with breathtaking views.",
    location: "Songpa-gu, Seoul",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80",
    amenities: ["Free WiFi", "Pool", "Spa", "Gym", "Restaurant"]
  });

  await storage.createPrice({ hotelId: signiel.id, provider: "Agoda", price: 450000, url: "#", isBestPrice: true });
  await storage.createPrice({ hotelId: signiel.id, provider: "Booking.com", price: 470000, url: "#", isBestPrice: false });
  await storage.createPrice({ hotelId: signiel.id, provider: "Hotels.com", price: 465000, url: "#", isBestPrice: false });

  const shilla = await storage.createHotel({
    destinationId: seoul.id,
    name: "The Shilla Seoul",
    description: "Representing the class and dignity of Korea.",
    location: "Jung-gu, Seoul",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80",
    amenities: ["Free WiFi", "Outdoor Pool", "Duty Free", "Gym"]
  });
  
  await storage.createPrice({ hotelId: shilla.id, provider: "Expedia", price: 380000, url: "#", isBestPrice: false });
  await storage.createPrice({ hotelId: shilla.id, provider: "Trip.com", price: 365000, url: "#", isBestPrice: true });

  // 3. Hotels (Paris)
  const ritz = await storage.createHotel({
    destinationId: paris.id,
    name: "Ritz Paris",
    description: "World-renowned luxury hotel at Place Vendôme.",
    location: "Place Vendôme, Paris",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80",
    amenities: ["Spa", "Bar", "Pool", "Luxury Dining"]
  });
  
  await storage.createPrice({ hotelId: ritz.id, provider: "Direct", price: 1500000, url: "#", isBestPrice: false });
  await storage.createPrice({ hotelId: ritz.id, provider: "Booking.com", price: 1450000, url: "#", isBestPrice: true });

  // 4. Hotels (Tokyo)
  const aman = await storage.createHotel({
    destinationId: tokyo.id,
    name: "Aman Tokyo",
    description: "Urban sanctuary high above the Otemachi district.",
    location: "Otemachi, Tokyo",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80",
    amenities: ["Onsen", "Spa", "City View", "Gym"]
  });

  await storage.createPrice({ hotelId: aman.id, provider: "Agoda", price: 1200000, url: "#", isBestPrice: true });

  console.log("Database seeded!");
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Seed data on startup
  seedDatabase().catch(console.error);

  app.get(api.destinations.list.path, async (req, res) => {
    const dests = await storage.getDestinations();
    res.json(dests);
  });

  app.get(api.destinations.get.path, async (req, res) => {
    const dest = await storage.getDestination(Number(req.params.id));
    if (!dest) {
      return res.status(404).json({ message: "Destination not found" });
    }
    res.json(dest);
  });

  app.get(api.hotels.list.path, async (req, res) => {
    const params = {
      query: req.query.query as string | undefined,
      destinationId: req.query.destinationId as string | undefined,
    };
    const results = await storage.getHotels(params);
    res.json(results);
  });

  app.get(api.hotels.get.path, async (req, res) => {
    const hotel = await storage.getHotel(Number(req.params.id));
    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }
    res.json(hotel);
  });

  // Mock Search (Crawling Trigger)
  app.post(api.hotels.search.path, async (req, res) => {
    // In a real app, this would trigger a crawler.
    // For now, we return the existing hotels in that location or just all hotels if match.
    // Simulating "finding" hotels.
    const { location } = req.body;
    const results = await storage.getHotels({ query: location });
    res.json(results);
  });

  return httpServer;
}
