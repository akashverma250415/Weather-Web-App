"use client";

import { Settings as SettingsIcon } from "lucide-react";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  return (
    <div className="w-full h-full flex flex-col animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your application preferences</p>
        </div>
      </div>
      
      <div className="grid gap-6 max-w-4xl">
        <Card className="glass-card border-none bg-card/40 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SettingsIcon className="w-5 h-5 text-primary" />
              Appearance
            </CardTitle>
            <CardDescription>Customize the look and feel of the application.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Theme</p>
                <p className="text-sm text-muted-foreground">Select light or dark mode.</p>
              </div>
              <ThemeSwitcher />
            </div>
            <Separator className="bg-border/50" />
            <div className="flex items-center justify-between opacity-50">
              <div>
                <p className="font-medium">Temperature Unit</p>
                <p className="text-sm text-muted-foreground">Switch between Celsius and Fahrenheit (Coming soon).</p>
              </div>
              <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
                <div className="px-3 py-1 rounded-md bg-background shadow-sm text-sm font-medium">°C</div>
                <div className="px-3 py-1 rounded-md text-sm font-medium text-muted-foreground">°F</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none bg-card/40 backdrop-blur-md">
          <CardHeader>
            <CardTitle>About AtmosAI</CardTitle>
            <CardDescription>Weather Intelligence Platform built for the modern web.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed">
              AtmosAI is a premium, high-performance weather dashboard built with Next.js 15, React 19, Tailwind CSS, and Framer Motion.
              It uses the Open-Meteo API for real-time weather data and forecasting.
              Developed by Akash Verma.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20">Next.js 15</span>
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20">React 19</span>
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20">Tailwind CSS</span>
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20">Framer Motion</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
