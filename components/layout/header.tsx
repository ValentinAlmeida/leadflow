"use client";

import { useState } from "react";
import { Activity, Moon, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Sidebar } from "./sidebar";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className={cn(
        "fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between px-4 md:px-6 transition-all duration-300",
        "border-b border-white/5 bg-black/20 backdrop-blur-md supports-[backdrop-filter]:bg-black/10"
      )}>
        
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden text-gray-400 -ml-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </Button>

          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300">
              <Activity className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col group-hover:translate-x-1 transition-transform duration-300">
              <span className="text-lg font-bold leading-none text-white tracking-wide">
                LeadFlow
              </span>
              <span className="text-[10px] text-muted-foreground font-medium mt-1 group-hover:text-blue-400 transition-colors hidden sm:block">
                Gestão Inteligente de Leads
              </span>
            </div>
          </div>
        </div>

        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-white hover:bg-white/10 rounded-full">
          <Moon className="h-5 w-5" />
        </Button>

      </header>

      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm md:hidden animate-in fade-in duration-200"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div className={cn(
        "fixed inset-y-0 left-0 z-[70] w-72 bg-[#0F1115] border-r border-white/5 shadow-2xl transition-transform duration-300 md:hidden",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex justify-end p-4">
          <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="h-5 w-5 text-gray-400" />
          </Button>
        </div>
        <div className="h-full" onClick={() => setIsMobileMenuOpen(false)}>
             <Sidebar />
        </div>
      </div>
    </>
  );
}