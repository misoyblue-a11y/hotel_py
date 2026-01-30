import { useRoute, useLocation } from "wouter";
import { useHotel } from "@/hooks/use-hotels";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Loader2, Star, MapPin, Check, ExternalLink, ShieldCheck, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function HotelDetails() {
  const [match, params] = useRoute("/hotels/:id");
  const id = parseInt(params?.id || "0");
  const { data: hotel, isLoading } = useHotel(id);
  const [, setLocation] = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Hotel not found</h1>
        <Button onClick={() => setLocation("/hotels")}>Back to Hotels</Button>
      </div>
    );
  }

  const bestPrice = hotel.prices?.length 
    ? hotel.prices.reduce((min, p) => p.price < min.price ? p : min, hotel.prices[0]) 
    : null;

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation />
      
      {/* Hero Gallery Grid */}
      <div className="container mx-auto px-4 pt-24 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[50vh] md:h-[60vh] rounded-2xl overflow-hidden shadow-2xl">
          {/* Main large image */}
          <div className="md:col-span-2 md:row-span-2 relative h-full">
            <img 
              src={hotel.imageUrl} 
              alt={hotel.name} 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-pointer" 
            />
          </div>
          {/* Secondary images - normally these would come from a gallery array */}
          <div className="hidden md:block relative h-full">
             <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80" alt="Interior" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="hidden md:block relative h-full">
             <img src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80" alt="Pool" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="hidden md:block relative h-full">
             <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80" alt="Room" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="hidden md:block relative h-full group cursor-pointer">
             <img src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80" alt="View" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <span className="text-white font-bold text-lg">+12 Photos</span>
             </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-16">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Content */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl font-display font-bold text-foreground mb-2">{hotel.name}</h1>
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-1 text-primary" />
                  {hotel.location}
                </div>
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center bg-primary/10 px-3 py-1 rounded-full mb-2">
                  <Star className="h-4 w-4 text-primary fill-primary mr-1" />
                  <span className="font-bold text-primary">{hotel.rating}.0</span>
                  <span className="text-muted-foreground ml-1 text-sm">Excellent</span>
                </div>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-red-500">
                  <Heart className="h-4 w-4 mr-2" /> Save
                </Button>
              </div>
            </div>

            <div className="prose max-w-none text-muted-foreground mb-10 leading-relaxed">
              <p>{hotel.description}</p>
            </div>

            <h3 className="font-display font-bold text-xl mb-6">Popular Amenities</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {hotel.amenities && Array.isArray(hotel.amenities) && hotel.amenities.map((amenity, i) => (
                <div key={i} className="flex items-center p-3 rounded-lg bg-secondary/30">
                  <Check className="h-4 w-4 text-primary mr-2" />
                  <span className="text-sm">{amenity}</span>
                </div>
              ))}
            </div>

            {/* Price Comparison Table */}
            <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm">
              <div className="bg-secondary/30 px-6 py-4 border-b border-border">
                <h3 className="font-bold text-lg">Compare Prices</h3>
              </div>
              <div className="divide-y divide-border">
                {hotel.prices?.map((price) => (
                  <div key={price.id} className={cn(
                    "flex items-center justify-between p-6 transition-colors",
                    price.id === bestPrice?.id ? "bg-primary/5" : "hover:bg-gray-50"
                  )}>
                    <div className="flex items-center gap-4">
                      <div className="font-bold text-lg w-32">{price.provider}</div>
                      {price.id === bestPrice?.id && (
                        <Badge className="bg-green-500 hover:bg-green-600">Best Deal</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="text-2xl font-bold text-foreground">
                          ${price.price}
                        </div>
                        {price.currency && <div className="text-xs text-muted-foreground">{price.currency}</div>}
                      </div>
                      <Button asChild className={cn(
                        "rounded-full w-32",
                        price.id === bestPrice?.id ? "bg-primary hover:bg-primary/90" : "bg-white border-2 border-primary text-primary hover:bg-primary/10 shadow-none"
                      )}>
                        <a href={price.url} target="_blank" rel="noopener noreferrer">
                          View Deal <ExternalLink className="ml-2 h-3 w-3" />
                        </a>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar - Sticky */}
          <div className="lg:w-96 shrink-0">
            <Card className="p-6 sticky top-24 shadow-xl border-border/50">
              <div className="mb-6">
                <span className="text-sm text-muted-foreground">From</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-primary">
                    ${bestPrice?.price}
                  </span>
                  <span className="text-muted-foreground">/ night</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-2">
                  <div className="border rounded-lg p-3">
                    <span className="text-xs text-muted-foreground block">Check-in</span>
                    <span className="font-bold">Oct 14</span>
                  </div>
                  <div className="border rounded-lg p-3">
                    <span className="text-xs text-muted-foreground block">Check-out</span>
                    <span className="font-bold">Oct 18</span>
                  </div>
                </div>
                <div className="border rounded-lg p-3">
                    <span className="text-xs text-muted-foreground block">Guests</span>
                    <span className="font-bold">2 Adults, 0 Children</span>
                </div>
              </div>

              <Button className="w-full h-12 text-lg font-bold rounded-xl shadow-lg shadow-primary/20 mb-4">
                Reserve Now
              </Button>
              
              <div className="text-center text-xs text-muted-foreground space-y-2">
                <div className="flex items-center justify-center gap-1">
                  <ShieldCheck className="h-4 w-4 text-green-500" />
                  <span>Free cancellation on most rooms</span>
                </div>
                <p>No credit card fees • Instant confirmation</p>
              </div>
            </Card>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
}
