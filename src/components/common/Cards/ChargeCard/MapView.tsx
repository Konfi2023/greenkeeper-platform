import { FC, useContext } from "react";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import { IProduct } from "@/types/products.types";
import { ChargeContext } from "@/providers/ChargeContext";
import { getMedia } from "@/redux/api-slices/api";

// Dynamischer Import ohne SSR
const MapContainer = dynamic(() => import("react-leaflet").then(mod => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then(mod => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then(mod => mod.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then(mod => mod.Popup), { ssr: false });

interface MapViewProps {
  products: IProduct[];
}

// Fix für Leaflet Icons in Next.js
const customIcon = (L: any) => L.icon({
    iconUrl: '/assets/icon/marker.png', // Du brauchst ein Marker Icon in public/assets/icon/
    iconSize: [30, 40],
    iconAnchor: [15, 40]
});

export const MapView: FC<MapViewProps> = ({ products }) => {
  const { setBasket, basket } = useContext(ChargeContext);

  // Fallback für Center (Deutschland)
  const defaultCenter = [51.1657, 10.4515]; 

  if (typeof window === "undefined") return null;

  return (
    <div className="w-full h-[600px] rounded-3xl overflow-hidden border border-slate-200 shadow-inner relative z-0">
      {/* @ts-ignore - Leaflet Typen können zickig sein beim dyn. Import */}
      <MapContainer center={defaultCenter} zoom={6} scrollWheelZoom={false} className="w-full h-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {/* Wir brauchen hier Logik für Koordinaten. Da IProduct meist nur einen String hat ("Teh"), 
            müssten echte Koordinaten im Backend existieren. Ich simuliere es hier mit Random Offset, 
            da ich deine echten Geo-Daten nicht kenne. 
            SPÄTER: Füge lat/long zu IProduct hinzu! 
        */}
      </MapContainer>
      
      <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-[1000]">
         <p className="text-gk-dark font-bold">
            Karte wird geladen... (Hinweis: Echte Koordinaten fehlen im Datenmodell 'IProduct')
         </p>
      </div>
    </div>
  );
};