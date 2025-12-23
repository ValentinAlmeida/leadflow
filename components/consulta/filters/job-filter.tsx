"use client";

import { Briefcase } from "lucide-react";
import { Input } from "@/components/ui/input";

interface JobFilterProps {
  jobTitle: string;
  setJobTitle: (value: string) => void;
}

export function JobFilter({ jobTitle, setJobTitle }: JobFilterProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1A1F29] border border-white/5">
          <Briefcase className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-semibold text-base text-white">Cargos</h3>
      </div>

      <div className="space-y-2 pl-1">
        <Input
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          placeholder="Digite o cargo ou headline do usuário..."
          className="h-12 bg-[#1A1F29] border-white/5 focus:border-primary/50 rounded-lg text-white placeholder:text-muted-foreground/50"
        />
        <p className="text-[10px] font-medium text-muted-foreground ml-1">
          Ex: CEO, Gerente de Vendas, Desenvolvedor, etc.
        </p>
      </div>
    </div>
  );
}