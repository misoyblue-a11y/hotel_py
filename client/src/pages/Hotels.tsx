import { useState } from "react";
import { useHotels } from "@/hooks/use-hotels";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HotelCard } from "@/components/HotelCard";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Search, SlidersHorizontal, ArrowDownWideNarrow } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export default function Hotels() {
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [searchQuery, setSearchQuery] = useState("");
  const { data: hotels, isLoading } = useHotels({ query: searchQuery });

  // Filter logic (client-side for this demo)
  const filteredHotels = hotels?.filter(hotel => {
    const lowestPrice = hotel.prices?.length ? Math.min(...hotel.prices.map(p => p.price)) : 0;
    return lowestPrice >= priceRange[0] && lowestPrice <= priceRange[1];
  });

  const FilterContent = () => (
    <div className="space-y-8">
      <div>
        <h3 className="font-semibold mb-4 text-lg">Price Range per Night</h3>
        <Slider
          defaultValue={[0, 1000]}
          max={2000}
          step={50}
          value={priceRange}
          onValueChange={setPriceRange}
          className="mb-6"
        />
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}+</span>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-4 text-lg">Star Rating</h3>
        <div className="space-y-3">
          {[5, 4, 3, 2, 1].map((star) => (
            <div key={star} className="flex items-center space-x-2">
              <Checkbox id={`star-${star}`} />
              <Label htmlFor={`star-${star}`} className="text-sm font-normal">
                {star} Stars
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-4 text-lg">Amenities</h3>
        <div className="space-y-3">
          {["Pool", "Spa", "Free WiFi", "Gym", "Restaurant", "Parking"].map((amenity) => (
            <div key={amenity} className="flex items-center space-x-2">
              <Checkbox id={`amenity-${amenity}`} />
              <Label htmlFor={`amenity-${amenity}`} className="text-sm font-normal">
                {amenity}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-secondary/20 flex flex-col font-sans">
      <Navigation />
      
      {/* Header Background */}
      <div className="bg-foreground text-white pt-32 pb-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-display font-bold mb-4">Luxury Hotels</h1>
          <p className="text-gray-400">Discover handpicked stays with exclusive rates.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 flex-1">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border sticky top-24">
              <div className="flex items-center gap-2 mb-6 text-foreground/80">
                <SlidersHorizontal className="h-5 w-5" />
                <span className="font-bold text-lg">Filters</span>
              </div>
              <FilterContent />
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Mobile Filter & Search Bar */}
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search hotels by name or location..."
                  className="pl-10 h-11 bg-white border-none shadow-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden bg-white shadow-sm h-11 border-none">
                    <SlidersHorizontal className="h-4 w-4 mr-2" /> Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <SheetHeader>
                    <SheetTitle>Filter Hotels</SheetTitle>
                  </SheetHeader>
                  <div className="py-6">
                    <FilterContent />
                  </div>
                </SheetContent>
              </Sheet>
              
              <Button variant="outline" className="hidden sm:flex bg-white shadow-sm h-11 border-none">
                <ArrowDownWideNarrow className="h-4 w-4 mr-2" /> Sort
              </Button>
            </div>

            {/* Results Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 justify-center py-20">
                <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto" />
                <p className="text-center mt-4 text-muted-foreground">Finding the best prices...</p>
              </div>
            ) : filteredHotels?.length === 0 ? (
              <div className="text-center py-20">
                <h3 className="text-xl font-bold mb-2">No hotels found</h3>
                <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredHotels?.map((hotel) => (
                  <HotelCard key={hotel.id} hotel={hotel} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}
