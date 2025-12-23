"use client";

import { Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

interface SearchCardProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchCard({ value, onChange }: SearchCardProps) {
  return (
    <Card className="border border-white/5 bg-[#16181D] shadow-lg rounded-xl">
      <CardContent className="p-8 space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1A1F29] border border-white/5">
            <Search className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-white text-base">Tema ou Palavra-chave</h3>
            <p className="text-sm text-muted-foreground">
              Pesquise por palavras-chave, hashtags, temas ou termos mencionados nos posts.
            </p>
          </div>
        </div>

        <div className="relative group">
          <Textarea
            placeholder="Ex: Marketing Digital, CEO, Startups de Tecnologia..."
            className="min-h-[120px] resize-none text-base bg-[#1A1F29] border-white/5 focus:border-primary/50 transition-all rounded-lg p-4 text-white placeholder:text-muted-foreground/40 shadow-inner"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            maxLength={255}
          />
          <div className="absolute bottom-3 right-3 text-xs font-medium text-muted-foreground">
            {value.length}/255
          </div>
        </div>
      </CardContent>
    </Card>
  );
}