import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useWeatherStore } from "@/store/weather-store";
import { useEffect, useRef } from "react";

// Fix for default marker icons in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const customIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Component to fly to new location when currentLocation changes in the store
function MapUpdater() {
  const map = useMap();
  const { currentLocation } = useWeatherStore();
  const prevLocation = useRef<{ lat: number; lon: number } | null>(null);

  useEffect(() => {
    if (!currentLocation) return;

    const hasChanged =
      !prevLocation.current ||
      prevLocation.current.lat !== currentLocation.lat ||
      prevLocation.current.lon !== currentLocation.lon;

    if (hasChanged) {
      map.flyTo([currentLocation.lat, currentLocation.lon], 12, {
        duration: 1.5,
      });
      prevLocation.current = { lat: currentLocation.lat, lon: currentLocation.lon };
    }
  }, [currentLocation, map]);

  return null;
}

export default function MapInner() {
  const { currentLocation, weatherData } = useWeatherStore();

  if (!currentLocation) return null;

  const position: [number, number] = [currentLocation.lat, currentLocation.lon];

  return (
    <MapContainer
      center={position}
      zoom={12}
      minZoom={2}
      maxZoom={19}
      scrollWheelZoom={true}
      zoomControl={true}
      style={{ height: "100%", width: "100%", background: "#e5e3df" }}
    >
      <MapUpdater />

      {/* OpenStreetMap - same style as Google Maps (clean, colorful, detailed) */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />

      <Marker position={position} icon={customIcon}>
        <Popup>
          <div style={{ minWidth: 160, fontFamily: "system-ui, sans-serif" }}>
            <p style={{ fontWeight: 700, fontSize: 14, margin: "0 0 4px 0" }}>
              {currentLocation.name}
            </p>
            <p style={{ fontSize: 11, color: "#666", margin: 0 }}>
              {currentLocation.state ? `${currentLocation.state}, ` : ""}
              {currentLocation.country}
            </p>
            {weatherData && (
              <div style={{ marginTop: 8, borderTop: "1px solid #e5e5e5", paddingTop: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, textTransform: "capitalize", color: "#555" }}>
                    {weatherData.current.condition}
                  </span>
                  <span style={{ fontSize: 20, fontWeight: 800, color: "#1a73e8" }}>
                    {Math.round(weatherData.current.temperature)}°C
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#888", marginTop: 4 }}>
                  <span>💧 {weatherData.current.humidity}%</span>
                  <span>💨 {Math.round(weatherData.current.windSpeed)} km/h</span>
                </div>
              </div>
            )}
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  );
}
