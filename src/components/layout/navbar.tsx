"use client";

import { CloudRainWind, Menu, Bell } from "lucide-react";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle
} from "@/components/ui/sheet";
import Link from "next/link";
import { useState, useEffect } from "react";
import { SearchBar } from "@/components/weather/search-bar";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Scroll detection removed as we are using a fixed blur for reliability
  }, []);

  return (
    <header
      className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md border-b border-border shadow-sm transition-all duration-300"
    >
      <div className="flex h-16 items-center px-4 md:px-6 gap-4">
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon" className="lg:hidden shrink-0" />
            }
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </SheetTrigger>
          <SheetContent side="left" className="w-72">
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <div className="flex flex-col gap-6 py-6">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
                  <CloudRainWind className="text-white w-4 h-4" />
                </div>
                <span className="font-bold text-xl tracking-tight">AtmosAI</span>
              </Link>
              
              <nav className="flex flex-col gap-2">
                <Link href="/" className="px-4 py-2 hover:bg-muted rounded-md transition-colors">Dashboard</Link>
                <Link href="/map" className="px-4 py-2 hover:bg-muted rounded-md transition-colors">Map View</Link>
                <Link href="/locations" className="px-4 py-2 hover:bg-muted rounded-md transition-colors">Locations</Link>
                <Link href="/settings" className="px-4 py-2 hover:bg-muted rounded-md transition-colors">Settings</Link>
              </nav>
            </div>
          </SheetContent>
        </Sheet>

        <div className="flex lg:hidden items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
            <CloudRainWind className="text-white w-4 h-4" />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-end lg:justify-between max-w-4xl mx-auto w-full">
          <div className="hidden md:flex w-full max-w-md">
            <SearchBar />
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <div className="hidden lg:block">
              <ThemeSwitcher />
            </div>
            <Button variant="outline" size="icon" className="rounded-full relative">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-background"></span>
            </Button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-200 to-orange-400 p-[2px] lg:hidden">
              <img
                src="https://api.dicebear.com/9.x/notionists/svg?seed=Akash"
                alt="Akash Verma"
                className="w-full h-full rounded-full bg-background object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
