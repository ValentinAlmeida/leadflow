"use client";

import { HistoryView } from "@/components/historico/history-view";

export default function HistoricoPage() {
  const animClass = "animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both";

  return (
    <div className="flex flex-col gap-8 p-6 md:p-10 max-w-7xl mx-auto pb-32">
      
      <div className={animClass}>
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Histórico de Ações
        </h1>
        <p className="text-muted-foreground text-base mt-2">
          Visualize todas as consultas e mensagens enviadas no sistema.
        </p>
      </div>

      <HistoryView />

    </div>
  );
}