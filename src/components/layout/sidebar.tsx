"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CloudRainWind, LayoutDashboard, Map, Settings, Compass } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Map View", href: "/map", icon: Map },
  { name: "Locations", href: "/locations", icon: Compass },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden lg:flex w-20 flex-col items-center py-8 bg-background border-r border-border z-50">
      <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 shadow-lg mb-12">
        <CloudRainWind className="text-white w-6 h-6" />
      </div>

      <nav className="flex flex-col gap-5 flex-1 w-full items-center">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Tooltip key={item.name}>
              <TooltipTrigger
                render={
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center justify-center w-11 h-11 rounded-2xl transition-all duration-300 group",
                      isActive
                        ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  />
                }
              >
                <item.icon className={cn("w-5 h-5", isActive ? "" : "group-hover:scale-110 transition-transform")} />
                <span className="sr-only">{item.name}</span>
              </TooltipTrigger>
              <TooltipContent side="right" className="ml-2">
                {item.name}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col items-center gap-6">
        <ThemeSwitcher />
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-200 to-orange-400 p-[2px]">
          <img
            src="https://api.dicebear.com/9.x/notionists/svg?seed=Akash"
            alt="Akash Verma"
            className="w-full h-full rounded-full bg-background object-cover"
          />
        </div>
      </div>
    </div>
  );
}
