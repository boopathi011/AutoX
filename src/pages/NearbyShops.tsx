import { useEffect, useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { MapPin, LocateFixed, Navigation as NavIcon } from "lucide-react";
// Ensure Leaflet default marker icons work with Vite bundling
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";

L.Icon.Default.mergeOptions({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
});

export default function NearbyShops() {
  type LatLng = { lat: number; lng: number };
  type Shop = {
    id: string;
    name: string;
    address: string;
    location: LatLng;
    hasWebLogin: boolean;
  };

  const DEFAULT_CENTER: LatLng = { lat: 13.0827, lng: 80.2707 }; // Chennai

  const { toast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [position, setPosition] = useState<LatLng | null>(null);
  const [locError, setLocError] = useState<string | null>(null);

  // Dummy shops (static) – replace with backend data when available
  const SHOPS: Shop[] = [
    { id: "S001", name: "AutoX Xerox - Anna Nagar", address: "Anna Nagar East", location: { lat: 13.0845, lng: 80.2100 }, hasWebLogin: true },
    { id: "S002", name: "Campus Prints - Nungambakkam", address: "Nungambakkam High Rd", location: { lat: 13.0604, lng: 80.2401 }, hasWebLogin: false },
    { id: "S003", name: "QuickCopy - T. Nagar", address: "Pondy Bazaar", location: { lat: 13.0418, lng: 80.2337 }, hasWebLogin: true },
    { id: "S004", name: "Bright Prints - Egmore", address: "Egmore", location: { lat: 13.0781, lng: 80.2607 }, hasWebLogin: false },
  ];

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setLocError("Geolocation is not supported in this browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocError(null);
      },
      (err) => {
        const msg = err.message || "Location permission denied";
        setLocError(msg);
        toast({ title: "Location unavailable", description: msg, variant: "destructive" });
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, [toast]);

  const center = position || DEFAULT_CENTER;

  const distanceKm = (a: LatLng, b: LatLng) => {
    const R = 6371;
    const dLat = ((b.lat - a.lat) * Math.PI) / 180;
    const dLon = ((b.lng - a.lng) * Math.PI) / 180;
    const la1 = (a.lat * Math.PI) / 180;
    const la2 = (b.lat * Math.PI) / 180;
    const s =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(la1) * Math.cos(la2);
    const c = 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
    return R * c;
  };



  const shopsSorted = useMemo(() => {
    return SHOPS.map((s) => ({ shop: s, dist: distanceKm(position || center, s.location) }))
      .sort((a, b) => a.dist - b.dist);
  }, [position, center]);


  const handleSelect = (s: Shop) => {
    if (!s.hasWebLogin) {
      toast({
        title: "Feature not available",
        description: `${s.name} hasn't enabled online orders yet. Try another shop.`,
        variant: "destructive",
      });
      return;
    }
    if (!user) {
      toast({ title: "Login required", description: "Please login to upload files for this shop." });
      navigate("/login");
      return;
    }
    toast({ title: "Shop selected", description: `Proceeding to upload for ${s.name}` });
    navigate(`/upload?shopId=${encodeURIComponent(s.id)}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="overflow-hidden shadow-card">
            <div className="p-4 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" /> Nearby Xerox Shops
                </h1>
                <p className="text-sm text-muted-foreground">
                  {position ? "Showing shops near your location" : locError ? "Showing popular areas" : "Detecting your location..."}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setPosition(null);
                    setLocError(null);
                    navigator.geolocation.getCurrentPosition(
                      (pos) => setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
                      (err) => setLocError(err.message || "Unable to fetch location"),
                      { enableHighAccuracy: true, timeout: 8000 }
                    );
                  }}
                  className="gap-2"
                >
                  <LocateFixed className="w-4 h-4" /> Use my location
                </Button>
              </div>
            </div>
            <div className="h-[480px]">
              <MapContainer center={[center.lat, center.lng]} zoom={13} style={{ height: "100%", width: "100%" }}>
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
                {position && (
                  <Marker position={[position.lat, position.lng]}>
                    <Popup>You are here</Popup>
                  </Marker>
                )}
                {SHOPS.map((s) => (
                  <Marker key={s.id} position={[s.location.lat, s.location.lng]} eventHandlers={{ click: () => handleSelect(s) }}>
                    <Popup>
                      <div className="space-y-1">
                        <p className="font-medium">{s.name}</p>
                        <p className="text-xs text-muted-foreground">{s.address || "Address unavailable"}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant={s.hasWebLogin ? "default" : "secondary"}>
                            {s.hasWebLogin ? "Online ordering" : "Offline only"}
                          </Badge>
                          <Button size="sm" className="gap-1" onClick={() => handleSelect(s)}>
                            <NavIcon className="w-3 h-3" /> Select
                          </Button>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          {shopsSorted.length === 0 && (
            <Card className="p-4 shadow-card">
              <p className="text-sm text-muted-foreground">No shops found nearby. Try expanding the radius or another area.</p>
            </Card>
          )}
          {shopsSorted.map(({ shop, dist }) => (
            <Card key={shop.id} className="p-4 shadow-card">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{shop.name}</h3>
                  <p className="text-sm text-muted-foreground">{shop.address}</p>
                  <p className="text-xs text-muted-foreground mt-1">{dist.toFixed(1)} km away</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={shop.hasWebLogin ? "default" : "secondary"}>
                    {shop.hasWebLogin ? "Online" : "Offline"}
                  </Badge>
                  <Button size="sm" onClick={() => handleSelect(shop)}>
                    {shop.hasWebLogin ? "Send Files" : "Not Available"}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
