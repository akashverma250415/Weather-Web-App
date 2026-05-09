"use client";

import { useWeatherStore } from "@/store/weather-store";
import { Sparkles, Shirt, Info, Newspaper } from "lucide-react";
import { motion } from "framer-motion";

export function WeatherInsights() {
  const { weatherData, isLoading } = useWeatherStore();

  if (isLoading || !weatherData) return null;

  const { current } = weatherData;

  const getClothingAdvice = () => {
    const temp = current.temperature;
    if (temp < 10) return "Heavy jacket, gloves and scarf recommended.";
    if (temp < 18) return "Light jacket or sweater would be comfortable.";
    if (temp < 25) return "T-shirt and light pants are perfect.";
    return "Breathable cotton clothing is best for this heat.";
  };

  const getHealthInsight = () => {
    if (current.uvIndex > 6) return "High UV levels. Wear sunscreen and stay in shade.";
    if (current.humidity > 70) return "High humidity may affect comfort levels.";
    return "Perfect weather for outdoor activities.";
  };

  const news = [
    {
      title: "Local Weather Report",
      description: `${current.condition} expected to continue for the next few hours in ${weatherData.location.name}.`,
      time: "2 mins ago"
    },
    {
      title: "Climate Update",
      description: "Regional temperatures are showing a slight upward trend this week.",
      time: "1 hour ago"
    }
  ];

  return (
    <div className="flex flex-col gap-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-3xl p-6 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles className="w-12 h-12" />
        </div>
        
        <div className="flex items-center gap-2 text-primary mb-4">
          <Sparkles className="w-5 h-5" />
          <h3 className="font-bold text-lg">AI Weather Insights</h3>
        </div>

        <div className="space-y-4">
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
              <Shirt className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm font-semibold">Clothing Advice</p>
              <p className="text-xs text-muted-foreground mt-0.5">{getClothingAdvice()}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
              <Info className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <p className="text-sm font-semibold">Health & Safety</p>
              <p className="text-xs text-muted-foreground mt-0.5">{getHealthInsight()}</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="glass-card rounded-3xl p-6">
        <div className="flex items-center gap-2 text-muted-foreground mb-6">
          <Newspaper className="w-5 h-5" />
          <h3 className="font-semibold text-sm tracking-wide uppercase">Weather News</h3>
        </div>

        <div className="space-y-6">
          {news.map((item, idx) => (
            <div key={idx} className="group cursor-pointer">
              <p className="text-xs text-primary font-medium mb-1">{item.time}</p>
              <p className="text-sm font-bold group-hover:text-primary transition-colors">{item.title}</p>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
