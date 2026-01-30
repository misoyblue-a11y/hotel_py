import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Plane, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navigation() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/hotels", label: "Hotels" },
    { href: "/destinations", label: "Destinations" },
    { href: "/deals", label: "Special Deals" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-4 border-b border-gray-100"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary p-2 rounded-lg text-white transform group-hover:scale-110 transition-transform duration-200">
              <Plane className="h-5 w-5" />
            </div>
            <span className={cn(
              "text-xl font-bold font-display tracking-tight transition-colors",
              isScrolled ? "text-foreground" : "text-white text-shadow"
            )}>
              LuxeVoyage
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary relative group",
                  location === link.href 
                    ? "text-primary font-semibold" 
                    : isScrolled ? "text-gray-600" : "text-white/90 hover:text-white text-shadow-sm"
                )}
              >
                {link.label}
                <span className={cn(
                  "absolute -bottom-1 left-0 w-full h-0.5 bg-primary origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100",
                  location === link.href && "scale-x-100"
                )} />
              </Link>
            ))}
            <Button 
              className={cn(
                "rounded-full px-6 transition-transform hover:scale-105 active:scale-95 shadow-lg",
                isScrolled ? "" : "bg-white text-primary hover:bg-white/90"
              )}
            >
              Sign In
            </Button>
          </nav>

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-primary">
                <Menu className={cn("h-6 w-6", !isScrolled && "text-white")} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <nav className="flex flex-col gap-6 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-lg font-medium transition-colors hover:text-primary",
                      location === link.href && "text-primary font-bold"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="h-px bg-border my-2" />
                <Button className="w-full rounded-full">Sign In</Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
