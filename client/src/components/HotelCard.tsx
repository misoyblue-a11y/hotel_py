import { Link } from "wouter";
import { Hotel } from "@/hooks/use-hotels";
import { Star, MapPin, Wifi, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface HotelCardProps {
  hotel: Hotel;
  featured?: boolean;
}

export function HotelCard({ hotel, featured = false }: HotelCardProps) {
  const lowestPrice = hotel.prices?.length 
    ? Math.min(...hotel.prices.map(p => p.price))
    : null;

  return (
    <Card className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 bg-white h-full flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* Descriptive alt text for accessibility */}
        <img
          src={hotel.imageUrl}
          alt={hotel.name}
          className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-bold text-foreground">{hotel.rating}.0</span>
          </div>
        </div>
        {featured && (
          <div className="absolute top-4 left-4 z-10">
            <Badge className="bg-primary/90 hover:bg-primary backdrop-blur-sm border-none">
              Featured
            </Badge>
          </div>
        )}
      </div>
      
      <CardContent className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2">
          <div className="space-y-1">
            <h3 className="font-display font-semibold text-xl leading-tight text-foreground group-hover:text-primary transition-colors">
              {hotel.name}
            </h3>
            <div className="flex items-center text-muted-foreground text-sm">
              <MapPin className="h-3.5 w-3.5 mr-1" />
              {hotel.location}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4 mt-2">
          {hotel.amenities && Array.isArray(hotel.amenities) && hotel.amenities.slice(0, 3).map((amenity, i) => (
            <span key={i} className="inline-flex items-center text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded-md">
              <Check className="h-3 w-3 mr-1 text-primary" />
              {amenity}
            </span>
          ))}
          {hotel.amenities && Array.isArray(hotel.amenities) && hotel.amenities.length > 3 && (
            <span className="text-xs text-muted-foreground px-2 py-1">+{(hotel.amenities.length - 3)} more</span>
          )}
        </div>

        <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">Prices from</span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-primary">
                {lowestPrice ? `$${lowestPrice.toLocaleString()}` : "Check dates"}
              </span>
              {lowestPrice && <span className="text-xs text-muted-foreground">/ night</span>}
            </div>
          </div>
          
          <Link href={`/hotels/${hotel.id}`}>
            <Button size="sm" className="rounded-full shadow-md shadow-primary/20 hover:shadow-primary/40 transition-all">
              View Deal
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
