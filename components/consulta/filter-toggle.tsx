"use client";

import { ChevronDown, ChevronUp } from "lucide-react";

interface FilterToggleProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function FilterToggle({ isOpen, onToggle }: FilterToggleProps) {
  return (
    <div className="flex justify-center">
      <button
        onClick={onToggle}
        className="flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors hover:scale-105"
      >
        {isOpen ? (
          <>
            <ChevronUp className="w-4 h-4" /> Ocultar filtros avançados
          </>
        ) : (
          <>
            <ChevronDown className="w-4 h-4" /> Exibir filtros avançados
          </>
        )}
      </button>
    </div>
  );
}