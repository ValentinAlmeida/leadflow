"use client";

import { X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { DateFilter } from "./filters/date-filter";
import { LocationFilter } from "./filters/location-filter";
import { JobFilter } from "./filters/job-filter";

interface FiltersContainerProps {
  dateStart: Date | undefined;
  setDateStart: (date: Date | undefined) => void;
  dateEnd: Date | undefined;
  setDateEnd: (date: Date | undefined) => void;
  selectedStates: string[];
  onToggleState: (uf: string) => void;
  jobTitle: string;
  setJobTitle: (value: string) => void;
  onClear: () => void;
  onApply: () => void;
}

export function FiltersContainer({
  dateStart,
  setDateStart,
  dateEnd,
  setDateEnd,
  selectedStates,
  onToggleState,
  jobTitle,
  setJobTitle,
  onClear,
  onApply,
}: FiltersContainerProps) {
  return (
    <Card className="border border-white/5 bg-[#16181D] shadow-lg rounded-xl animate-in fade-in slide-in-from-top-4 duration-300">
      <CardContent className="p-8 space-y-10">
        
        <DateFilter 
          dateStart={dateStart} 
          setDateStart={setDateStart} 
          dateEnd={dateEnd} 
          setDateEnd={setDateEnd} 
        />

        <div className="border-t border-white/5" />

        <LocationFilter 
          selectedStates={selectedStates} 
          onToggleState={onToggleState} 
        />

        <div className="border-t border-white/5" />

        <JobFilter 
          jobTitle={jobTitle} 
          setJobTitle={setJobTitle} 
        />

        <div className="flex items-center justify-between pt-6 border-t border-white/5">
          <Button
            variant="ghost"
            onClick={onClear}
            className="text-gray-400 hover:text-white hover:bg-white/5 rounded-full"
          >
            <X className="w-4 h-4 mr-2" /> Limpar filtros
          </Button>
          <Button
            onClick={onApply}
            className="bg-primary hover:bg-primary/90 text-white font-bold rounded-full px-8 shadow-lg shadow-primary/20 border-0"
          >
            <Check className="w-4 h-4 mr-2" /> Aplicar filtros
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}