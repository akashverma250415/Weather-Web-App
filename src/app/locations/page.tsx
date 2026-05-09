"use client";

import { useWeatherStore } from "@/store/weather-store";
import { Compass, Trash2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LocationsPage() {
  const { savedLocations, removeSavedLocation, setCurrentLocation } = useWeatherStore();

  return (
    <div className="w-full h-full flex flex-col animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Saved Locations</h1>
          <p className="text-muted-foreground mt-1">Manage your favorite places</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedLocations.length === 0 ? (
          <div className="col-span-full glass-card rounded-3xl p-12 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mb-4">
              <Compass className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No saved locations</h3>
            <p className="text-muted-foreground">Search for a city and save it to quickly access its weather data later.</p>
          </div>
        ) : (
          savedLocations.map((location, idx) => (
            <div key={`${location.lat}-${location.lon}-${idx}`} className="glass-card rounded-3xl p-6 relative group flex flex-col justify-between">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-2 text-primary">
                  <MapPin className="w-5 h-5" />
                  <h3 className="text-xl font-bold">{location.name}</h3>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:bg-red-500/10 hover:text-red-600"
                  onClick={() => removeSavedLocation(location.name)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="text-sm text-muted-foreground mb-6">
                {location.state ? `${location.state}, ` : ""}{location.country}
              </div>
              
              <Button 
                className="w-full rounded-xl" 
                variant="secondary"
                onClick={() => setCurrentLocation(location)}
              >
                View Weather
              </Button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
