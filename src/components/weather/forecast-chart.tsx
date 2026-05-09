"use client";

import { useWeatherStore } from "@/store/weather-store";
import { Skeleton } from "@/components/ui/skeleton";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { format, parseISO } from "date-fns";
import { Activity, ArrowRight } from "lucide-react";
import Link from "next/link";

export function ForecastChart() {
  const { weatherData, isLoading, error } = useWeatherStore();

  if (isLoading) {
    return (
      <div className="glass-card rounded-3xl p-6 w-full h-full min-h-[300px]">
        <Skeleton className="w-1/3 h-6 rounded-full mb-8" />
        <Skeleton className="w-full h-48 rounded-2xl" />
      </div>
    );
  }

  if (error || !weatherData) {
    return null;
  }

  const { hourly } = weatherData;

  const data = hourly.time.map((time, index) => ({
    time: format(parseISO(time), "h a"),
    temp: Math.round(hourly.temperature[index]),
    precip: hourly.precipitationProbability[index],
  })).slice(0, 12); // Show next 12 hours

  return (
    <Link href="/map" className="block group">
      <div className="glass-card rounded-3xl p-6 w-full flex flex-col transition-all duration-300 group-hover:bg-card/60 group-hover:scale-[1.01] cursor-pointer">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Activity className="w-5 h-5 group-hover:text-primary transition-colors" />
            <h3 className="font-semibold text-sm tracking-wide uppercase">Temperature & Rain</h3>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4 text-xs font-medium">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span>Temp (°C)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-blue-400" />
                <span>Rain (%)</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 ml-2" />
          </div>
        </div>

        <div className="flex-1 w-full min-h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="precipGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="time" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} 
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-background/95 backdrop-blur-md border border-border p-3 rounded-2xl shadow-2xl flex flex-col gap-2">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{payload[0].payload.time}</p>
                        <div className="flex flex-col gap-1">
                          <p className="text-xl font-black text-primary">{payload[0].value}°C</p>
                          <p className="text-sm font-bold text-blue-400">{payload[1].value}% Rain</p>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="temp"
                stroke="hsl(var(--primary))"
                strokeWidth={4}
                fillOpacity={1}
                fill="url(#tempGradient)"
                activeDot={{ r: 6, fill: "hsl(var(--primary))", stroke: "var(--background)", strokeWidth: 3 }}
              />
              <Area
                type="monotone"
                dataKey="precip"
                stroke="#60a5fa"
                strokeWidth={3}
                strokeDasharray="5 5"
                fillOpacity={1}
                fill="url(#precipGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Link>
  );
}
