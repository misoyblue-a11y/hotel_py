import { useDestinations } from "@/hooks/use-hotels";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function Destinations() {
  const { data: destinations, isLoading } = useDestinations();

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navigation />
      
      <div className="bg-foreground text-white pt-32 pb-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-display font-bold mb-4">Explore the World</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From bustling metropolises to serene island getaways, discover our curated collection of destinations.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations?.map((dest) => (
              <Link key={dest.id} href={`/hotels?destinationId=${dest.id}`}>
                <div className="group cursor-pointer rounded-2xl overflow-hidden shadow-lg bg-white h-[400px] flex flex-col hover:-translate-y-2 transition-transform duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={dest.imageUrl} 
                      alt={dest.name} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <h2 className="absolute bottom-4 left-6 text-2xl font-display font-bold text-white tracking-wide">
                      {dest.name}
                    </h2>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <p className="text-muted-foreground line-clamp-3">
                      {dest.description}
                    </p>
                    <span className="text-primary font-bold group-hover:underline mt-4 inline-block">
                      View Hotels
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
