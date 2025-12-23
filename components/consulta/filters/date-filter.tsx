"use client";

import { Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface DateFilterProps {
  dateStart: Date | undefined;
  setDateStart: (date: Date | undefined) => void;
  dateEnd: Date | undefined;
  setDateEnd: (date: Date | undefined) => void;
}

export function DateFilter({ dateStart, setDateStart, dateEnd, setDateEnd }: DateFilterProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1A1F29] border border-white/5">
          <CalendarIcon className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-semibold text-base text-white">Data de Publicação</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-1">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground pl-1">Data Inicial</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal h-12 border-white/5 bg-[#1A1F29] hover:bg-white/5 transition-colors rounded-lg text-sm text-white",
                  !dateStart && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4 text-primary" />
                {dateStart ? format(dateStart, "dd/MM/yyyy") : <span>dd/mm/aaaa</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 border-border shadow-xl">
              <Calendar mode="single" selected={dateStart} onSelect={setDateStart} initialFocus locale={ptBR} />
            </PopoverContent>
          </Popover>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground pl-1">Data Final</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal h-12 border-white/5 bg-[#1A1F29] hover:bg-white/5 transition-colors rounded-lg text-sm text-white",
                  !dateEnd && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4 text-primary" />
                {dateEnd ? format(dateEnd, "dd/MM/yyyy") : <span>dd/mm/aaaa</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 border-border shadow-xl">
              <Calendar mode="single" selected={dateEnd} onSelect={setDateEnd} initialFocus locale={ptBR} />
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  );
}