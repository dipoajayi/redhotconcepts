import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

// Import the type from App or redefine it to match
type DesignTheme = "afro-luxe" | "sunset-cinema" | "platinum-editorial";

interface DesignSwitcherProps {
  currentTheme: DesignTheme;
  onThemeChange: (theme: DesignTheme) => void;
}

export function DesignSwitcher({ currentTheme, onThemeChange }: DesignSwitcherProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 p-2 bg-black/80 backdrop-blur-md rounded-xl border border-white/10 shadow-2xl">
      <div className="text-xs font-bold text-white/50 px-2 uppercase tracking-wider mb-1">Design Concept</div>
      <div className="flex gap-2">
        <Button 
          variant={currentTheme === "afro-luxe" ? "default" : "outline"} 
          size="sm"
          onClick={() => onThemeChange("afro-luxe")}
          className={cn(
            "transition-all duration-300",
            currentTheme === "afro-luxe" 
              ? "bg-purple-600 hover:bg-purple-700 text-white border-transparent" 
              : "bg-transparent text-white border-white/20 hover:bg-white/10"
          )}
        >
          Afro-Luxe
        </Button>
        <Button 
          variant={currentTheme === "sunset-cinema" ? "default" : "outline"} 
          size="sm"
          onClick={() => onThemeChange("sunset-cinema")}
          className={cn(
            "transition-all duration-300",
            currentTheme === "sunset-cinema" 
              ? "bg-orange-600 hover:bg-orange-700 text-white border-transparent" 
              : "bg-transparent text-white border-white/20 hover:bg-white/10"
          )}
        >
          Sunset
        </Button>
        <Button 
          variant={currentTheme === "platinum-editorial" ? "default" : "outline"} 
          size="sm"
          onClick={() => onThemeChange("platinum-editorial")}
          className={cn(
            "transition-all duration-300",
            currentTheme === "platinum-editorial" 
              ? "bg-white hover:bg-gray-200 text-black border-transparent" 
              : "bg-transparent text-white border-white/20 hover:bg-white/10"
          )}
        >
          Platinum
        </Button>
      </div>
    </div>
  );
}
