"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ConsultButtonProps {
  disabled: boolean;
  onClick: () => void;
}

export function ConsultButton({ disabled, onClick }: ConsultButtonProps) {
  return (
    <div className="flex justify-center mt-4">
      <Button
        size="lg"
        disabled={disabled}
        onClick={onClick}
        className={cn(
          "h-14 px-12 text-lg font-bold rounded-full transition-all border-0",
          disabled
            ? "bg-[#1E2028] text-gray-500 cursor-not-allowed opacity-50"
            : "bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)] hover:scale-105 active:scale-95"
        )}
      >
        <Search className="mr-2 w-5 h-5 stroke-[3px]" />
        Consultar Leads
      </Button>
    </div>
  );
}