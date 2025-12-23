"use client";

import { MapPin, X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

const UFS = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA",
  "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN",
  "RS", "RO", "RR", "SC", "SP", "SE", "TO"
];

interface LocationFilterProps {
  selectedStates: string[];
  onToggleState: (uf: string) => void;
}

export function LocationFilter({ selectedStates, onToggleState }: LocationFilterProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1A1F29] border border-white/5">
          <MapPin className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-semibold text-base text-white">Localidade (Estados)</h3>
      </div>

      <div className="space-y-4 pl-1">
        <div className="flex items-center px-4 py-3 bg-[#1A1F29] rounded-lg border border-white/5">
          <span className="text-sm font-medium text-muted-foreground">
            {selectedStates.length} estado(s) selecionado(s)
          </span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 gap-y-4 gap-x-2 pt-2">
          {UFS.map((uf) => (
            <div key={uf} className="flex items-center space-x-2.5">
              <Checkbox
                id={uf}
                checked={selectedStates.includes(uf)}
                onCheckedChange={() => onToggleState(uf)}
                className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary h-4 w-4 rounded-[4px]"
              />
              <label
                htmlFor={uf}
                className="text-xs font-bold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-400 cursor-pointer hover:text-white transition-colors"
              >
                {uf}
              </label>
            </div>
          ))}
        </div>

        {selectedStates.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2 mt-2">
            {selectedStates.map((uf) => (
              <div
                key={uf}
                className="flex items-center gap-1 bg-[#1E293B] text-primary text-[11px] font-bold px-3 py-1 rounded-full border border-primary/20 animate-in zoom-in-95"
              >
                {uf}
                <button onClick={() => onToggleState(uf)} className="hover:text-white ml-1">
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}