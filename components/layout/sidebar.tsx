"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Clock, LayoutDashboard, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { title: "Consultar Leads", href: "/", icon: Search },
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Análises", href: "/analises", icon: BarChart3 },
  { title: "Histórico", href: "/historico", icon: Clock },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="h-full w-full flex flex-col pt-4 md:fixed md:w-72 md:pt-20 md:border-r md:border-white/5 md:bg-[#0F1115] md:z-40 md:left-0 md:top-0 md:bottom-0">
      <nav className="flex flex-col gap-3 px-6">
        {menuItems.map((item) => {
          const isActive = pathname === item.href; 
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-4 rounded-full px-5 py-3.5 transition-all duration-200",
                isActive 
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20" 
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className={cn("h-5 w-5", isActive ? "text-white" : "text-gray-400 group-hover:text-white transition-colors")} />
              <span className="text-sm font-bold">{item.title}</span>

              {isActive && (
                <div className="ml-auto h-1.5 w-1.5 rounded-full bg-white shadow-sm" />
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}