import { useHotels } from "@/hooks/use-hotels";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HotelCard } from "@/components/HotelCard";
import { Loader2, Tag, Percent } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function SpecialDeals() {
  const { data: hotels, isLoading } = useHotels();

  // Mock logic to show "deals"
  const deals = hotels?.slice(0, 4) || [];

  return (
    <div className="min-h-screen bg-secondary/20 font-sans">
      <Navigation />
      
      <div className="bg-primary text-white pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Percent className="w-64 h-64" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <Badge className="bg-white/20 hover:bg-white/30 text-white border-none px-3 py-1">Limited Time</Badge>
            <Badge className="bg-yellow-400 hover:bg-yellow-500 text-black border-none px-3 py-1 font-bold">Up to 50% Off</Badge>
          </div>
          <h1 className="text-5xl font-display font-bold mb-4">Special Offers</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Grab these exclusive deals before they expire. Luxury stays at unbeatable prices.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : (
          <div className="space-y-12">
            <div className="flex items-center gap-2 text-primary font-bold text-xl">
              <Tag className="h-6 w-6" />
              <h2>Deals of the Week</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {deals.map((hotel) => (
                <div key={hotel.id} className="relative">
                  <div className="absolute -top-3 -right-3 z-20 bg-red-500 text-white w-14 h-14 rounded-full flex items-center justify-center font-bold shadow-lg transform rotate-12">
                    -30%
                  </div>
                  <HotelCard hotel={hotel} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
