import { useState } from "react";
import { useLocation } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HotelCard } from "@/components/HotelCard";
import { useHotels, useDestinations } from "@/hooks/use-hotels";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DatePickerWithRange } from "@/components/ui/date-range-picker"; // Assumption: implemented in base UI
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon, MapPin, Users, Search, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";

export default function Home() {
  const [location, setLocation] = useLocation();
  const { data: hotels, isLoading: hotelsLoading } = useHotels();
  const { data: destinations, isLoading: destinationsLoading } = useDestinations();
  const [date, setDate] = useState<any>();

  // Mock featured logic - in real app, filter by 'featured' flag
  const featuredHotels = hotels?.slice(0, 3) || [];
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation("/hotels");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Unsplash image: Luxury tropical resort with pool at sunset */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1571896349842-6e53ce41e8f2?q=80&w=2000&auto=format&fit=crop" 
            alt="Luxury Resort" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700 text-shadow-lg">
            Find Your Next <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
              Extraordinary Stay
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 text-shadow">
            Compare prices from top booking sites and save up to 70% on luxury hotels worldwide.
          </p>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto bg-white rounded-2xl p-4 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input 
                  placeholder="Where are you going?" 
                  className="pl-10 h-12 border-none bg-secondary/30 focus-visible:ring-1 focus-visible:ring-primary text-base"
                />
              </div>
              
              <div className="flex-1">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full h-12 justify-start text-left font-normal border-none bg-secondary/30 text-base",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-5 w-5" />
                      {date?.from ? (
                        date.to ? (
                          <>
                            {format(date.from, "LLL dd, y")} -{" "}
                            {format(date.to, "LLL dd, y")}
                          </>
                        ) : (
                          format(date.from, "LLL dd, y")
                        )
                      ) : (
                        <span>Check-in - Check-out</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      initialFocus
                      mode="range"
                      defaultMonth={date?.from}
                      selected={date}
                      onSelect={setDate}
                      numberOfMonths={2}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="w-full md:w-[140px] relative">
                <Users className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input 
                  type="number" 
                  placeholder="2 Guests" 
                  className="pl-10 h-12 border-none bg-secondary/30 focus-visible:ring-1 focus-visible:ring-primary text-base"
                  min={1}
                />
              </div>

              <Button type="submit" size="lg" className="h-12 px-8 text-base bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 rounded-xl">
                Search
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Popular Destinations</h2>
              <p className="text-muted-foreground text-lg">Curated cities for your next adventure</p>
            </div>
            <Button variant="ghost" className="hidden md:flex text-primary hover:text-primary/80 group">
              View all destinations <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinationsLoading ? (
              // Skeleton loading
              Array(4).fill(0).map((_, i) => (
                <div key={i} className="h-80 bg-muted animate-pulse rounded-2xl" />
              ))
            ) : destinations?.slice(0, 4).map((dest) => (
              <a href={`/hotels?destinationId=${dest.id}`} key={dest.id} className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500">
                <img 
                  src={dest.imageUrl} 
                  alt={dest.name} 
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-display font-bold mb-1">{dest.name}</h3>
                  <p className="text-white/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-2">
                    {dest.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Exclusive Deals</h2>
            <p className="text-muted-foreground text-lg">Top-rated stays with exceptional prices available now.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hotelsLoading ? (
              Array(3).fill(0).map((_, i) => <div key={i} className="h-96 bg-muted animate-pulse rounded-2xl" />)
            ) : featuredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} featured={true} />
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-8">
              Explore All Offers
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Unlock Secret Prices</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join 2 million travelers and get access to exclusive member-only deals up to 50% off.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input 
              placeholder="Enter your email" 
              className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 h-12 rounded-xl focus-visible:ring-white" 
            />
            <Button className="h-12 px-8 bg-white text-primary hover:bg-blue-50 font-semibold rounded-xl">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
