import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, MapPin, Navigation, Phone, Clock, Fuel, LocateFixed, AlertCircle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useTheme } from "@/contexts/ThemeContext";
import { PremiumGate } from "@/components/PremiumGate";
import { Moon, Sun } from "lucide-react";

interface Coords {
  lat: number;
  lng: number;
}

interface Station {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string | null;
  lat: number;
  lng: number;
  distance: number;
  accessTime: string | null;
  cards: string | null;
  owner: string | null;
}

function distanceLabel(miles: number) {
  if (miles < 0.1) return "< 0.1 mi";
  if (miles < 10) return `${miles.toFixed(1)} mi`;
  return `${Math.round(miles)} mi`;
}

function distanceBadgeColor(miles: number) {
  if (miles <= 2) return "bg-green-500/20 text-green-400 border-green-500/30";
  if (miles <= 8) return "bg-orange-500/20 text-orange-400 border-orange-500/30";
  return "bg-muted/40 text-muted-foreground border-border";
}

function openNavigation(station: Station, provider: "apple" | "google" | "waze") {
  const { lat, lng, name, address, city, state } = station;
  const fullAddress = encodeURIComponent(`${address}, ${city}, ${state}`);
  const label = encodeURIComponent(name);

  const urls: Record<string, string> = {
    apple: `maps://maps.apple.com/?daddr=${lat},${lng}&dirflg=d`,
    google: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${label}`,
    waze: `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`,
  };

  window.open(urls[provider], "_blank");
}

function NavButtons({ station }: { station: Station }) {
  return (
    <div className="flex gap-2 mt-3">
      <button
        onClick={() => openNavigation(station, "apple")}
        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 border border-border/50 transition-all active:scale-95 touch-manipulation text-xs font-medium text-foreground"
      >
        🍎 Apple Maps
      </button>
      <button
        onClick={() => openNavigation(station, "google")}
        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 border border-border/50 transition-all active:scale-95 touch-manipulation text-xs font-medium text-foreground"
      >
        🗺 Google Maps
      </button>
      <button
        onClick={() => openNavigation(station, "waze")}
        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 border border-border/50 transition-all active:scale-95 touch-manipulation text-xs font-medium text-foreground"
      >
        🔵 Waze
      </button>
    </div>
  );
}

function StationCard({ station, index }: { station: Station; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="glass hover-lift smooth-entrance rounded-xl border border-border/50 overflow-hidden cursor-pointer"
      style={{ animationDelay: `${index * 60}ms` }}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="p-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            {/* Fuel icon */}
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/20 flex items-center justify-center mt-0.5">
              <Fuel className="h-5 w-5 text-orange-500" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-foreground text-sm leading-tight truncate">
                {station.name}
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                <MapPin className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">{station.address}, {station.city}</span>
              </p>
            </div>
          </div>

          {/* Distance badge + chevron */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${distanceBadgeColor(station.distance)}`}>
              {distanceLabel(station.distance)}
            </span>
            <ChevronRight className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${expanded ? "rotate-90" : ""}`} />
          </div>
        </div>

        {/* Expanded content */}
        {expanded && (
          <div className="mt-3 space-y-2 border-t border-border/40 pt-3">
            {station.accessTime && (
              <div className="flex items-start gap-2 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5 mt-0.5 flex-shrink-0 text-orange-500/70" />
                <span>{station.accessTime}</span>
              </div>
            )}
            {station.phone && (
              <a
                href={`tel:${station.phone}`}
                onClick={e => e.stopPropagation()}
                className="flex items-center gap-2 text-xs text-orange-400 hover:text-orange-300 transition-colors"
              >
                <Phone className="h-3.5 w-3.5 flex-shrink-0" />
                <span>{station.phone}</span>
              </a>
            )}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-orange-500/70" />
              <span>{station.address}, {station.city}, {station.state} {station.zip}</span>
            </div>

            <NavButtons station={station} />
          </div>
        )}
      </div>
    </div>
  );
}

export default function StationFinder() {
  const [, setLocation] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [coords, setCoords] = useState<Coords | null>(null);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);
  const [radius, setRadius] = useState(15);

  const { data: stations, isLoading, error, refetch } = trpc.stations.findE85.useQuery(
    { lat: coords?.lat ?? 0, lng: coords?.lng ?? 0, radius, limit: 30 },
    { enabled: !!coords }
  );

  const locate = () => {
    setLocating(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      pos => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocating(false);
      },
      err => {
        setGeoError("Location access denied. Enable location to find nearby stations.");
        setLocating(false);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  // Auto-locate on mount
  useEffect(() => {
    locate();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocation("/")}
              className="min-h-[44px] min-w-[44px] touch-manipulation"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
                <Fuel className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-orange-500 via-orange-400 to-orange-600 bg-clip-text text-transparent">
                  E85 Stations
                </h1>
                <p className="text-xs text-muted-foreground">Find nearby flex fuel</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full min-h-[44px] min-w-[44px] touch-manipulation"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-6 max-w-2xl mx-auto px-4">
        <PremiumGate featureName="E85 Station Finder">
        {/* Controls */}
        <div className="flex items-center gap-3 mb-6">
          <Button
            onClick={locate}
            disabled={locating}
            className="gap-2 min-h-[44px] bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 touch-manipulation flex-1 sm:flex-none"
          >
            <LocateFixed className={`h-4 w-4 ${locating ? "animate-spin" : ""}`} />
            {locating ? "Locating..." : coords ? "Re-locate" : "Use My Location"}
          </Button>

          {/* Radius selector */}
          <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 h-11">
            <Navigation className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <select
              value={radius}
              onChange={e => setRadius(Number(e.target.value))}
              className="bg-transparent text-sm text-foreground outline-none cursor-pointer"
            >
              <option value={5}>5 mi</option>
              <option value={10}>10 mi</option>
              <option value={15}>15 mi</option>
              <option value={25}>25 mi</option>
              <option value={50}>50 mi</option>
            </select>
          </div>
        </div>

        {/* Error state */}
        {geoError && (
          <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-xl mb-6">
            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
            <p className="text-sm text-destructive">{geoError}</p>
          </div>
        )}

        {/* Loading skeleton */}
        {(isLoading || locating) && (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-20 bg-card border border-border/50 rounded-xl animate-pulse" />
            ))}
          </div>
        )}

        {/* API error */}
        {error && !isLoading && (
          <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-xl">
            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-destructive">Failed to load stations</p>
              <p className="text-xs text-muted-foreground mt-1">{error.message}</p>
              <Button variant="outline" size="sm" onClick={() => refetch()} className="mt-3">
                Try Again
              </Button>
            </div>
          </div>
        )}

        {/* No location yet */}
        {!coords && !locating && !geoError && (
          <div className="text-center py-16 space-y-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/20 flex items-center justify-center mx-auto">
              <Fuel className="h-10 w-10 text-orange-500/50" />
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">Find E85 Near You</p>
              <p className="text-sm text-muted-foreground mt-1">Enable location to discover nearby flex fuel stations</p>
            </div>
            <Button onClick={locate} className="gap-2 bg-gradient-to-r from-orange-500 to-orange-600">
              <LocateFixed className="h-4 w-4" />
              Enable Location
            </Button>
          </div>
        )}

        {/* Results */}
        {stations && !isLoading && (
          <div className="space-y-3">
            {/* Result count header */}
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-muted-foreground">
                {stations.length === 0
                  ? "No stations found"
                  : `${stations.length} station${stations.length !== 1 ? "s" : ""} within ${radius} miles`}
              </p>
              {stations.length > 0 && (
                <span className="text-xs text-orange-500 font-medium">Tap to navigate ↓</span>
              )}
            </div>

            {stations.length === 0 && (
              <div className="text-center py-12 space-y-3">
                <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mx-auto">
                  <Fuel className="h-8 w-8 text-muted-foreground/40" />
                </div>
                <div>
                  <p className="text-base font-medium text-muted-foreground">No E85 stations found</p>
                  <p className="text-sm text-muted-foreground/70 mt-1">Try expanding the search radius</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setRadius(r => Math.min(r + 10, 50))}
                >
                  Expand to {Math.min(radius + 10, 50)} miles
                </Button>
              </div>
            )}

            {(stations as Station[]).map((station: Station, i: number) => (
              <StationCard key={station.id} station={station} index={i} />
            ))}
          </div>
        )}

        {/* NREL attribution */}
        {stations && stations.length > 0 && (
          <p className="text-xs text-muted-foreground/50 text-center mt-8">
            Station data provided by NREL Alternative Fuels Station Locator
          </p>
        )}
        </PremiumGate>
      </main>
    </div>
  );
}
