"use client";

import { Card } from "@/components/ui/card";

export function LoadingModal() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <Card className="w-[450px] border border-white/10 bg-[#16181D] shadow-2xl">
        <div className="flex flex-col items-center px-10 py-12 text-center">
          
          <div className="relative mb-6 flex items-center justify-center">
            <div className="absolute h-16 w-16 rounded-full border-4 border-white/5"></div>
            
            <div className="h-16 w-16 animate-spin rounded-full border-4 border-t-cyan-500 border-r-blue-600 border-b-transparent border-l-transparent shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
          </div>

          <h2 className="text-xl font-bold text-white tracking-tight">
            Consultando informações no LinkedIn
          </h2>

          <p className="mt-3 text-sm text-muted-foreground font-medium">
            Por favor, aguarde enquanto processamos sua solicitação...
          </p>

          <div className="mt-10 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
            <div className="h-full w-1/3 animate-[indeterminate_1.5s_infinite_linear] bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
          </div>

        </div>
      </Card>

      <style jsx global>{`
        @keyframes indeterminate {
          0% { transform: translateX(-150%); }
          100% { transform: translateX(350%); }
        }
      `}</style>
    </div>
  );
}