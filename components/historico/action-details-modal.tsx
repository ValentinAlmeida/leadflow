"use client";

import { useEffect } from "react";
import { X, Calendar, MapPin, Briefcase, Download, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ActionDetails {
  readonly id: number;
  readonly type: 'CONSULTA' | 'MENSAGEM';
  readonly subType?: 'WhatsApp' | 'LinkedIn' | 'E-mail';
  readonly title: string;
  readonly user: string;
  readonly date: string;
  readonly keyword?: string;
  readonly filters?: {
    readonly period: string;
    readonly states: readonly string[];
    readonly roles: string;
  };
  readonly leadsCount?: number;
}

interface ActionDetailsModalProps {
  action: ActionDetails | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ActionDetailsModal({ action, isOpen, onClose }: ActionDetailsModalProps) {
  
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !action) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
      
      <div className="relative w-full max-w-xl max-h-[85vh] flex flex-col rounded-xl border border-white/10 bg-[#16181D] shadow-2xl animate-in zoom-in-95 slide-in-from-bottom-4 duration-300">
        
        <div className="flex items-center justify-between border-b border-white/5 p-5 shrink-0">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-gray-400" />
            <h2 className="text-lg font-bold text-white">Detalhes da Ação</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-white/5 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          
          <p className="text-sm text-muted-foreground -mt-2">Informações completas sobre a ação executada</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Tipo de Ação</span>
                <div>
                    <span className={cn(
                        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                        action.type === 'CONSULTA' 
                            ? "bg-blue-500/10 text-blue-500" 
                            : "bg-purple-500/10 text-purple-500"
                    )}>
                        {action.type === 'CONSULTA' ? 'Consulta' : 'Envio de Mensagem'}
                    </span>
                </div>
            </div>
            <div className="space-y-1">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Usuário</span>
                <p className="text-sm font-bold text-white">{action.user}</p>
            </div>
            <div className="space-y-1">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Data e Hora</span>
                <p className="text-sm font-bold text-white">{action.date}</p>
            </div>
            <div className="flex items-end justify-start sm:justify-end">
                <Button variant="outline" size="sm" className="bg-transparent border-white/10 hover:bg-white/5 text-xs h-8 w-full sm:w-auto">
                    <Download className="w-3 h-3 mr-2" /> Exportar CSV
                </Button>
            </div>
          </div>

          <div className="border-t border-white/5" />

          {action.keyword && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-cyan-500">
                    <div className="text-sm font-bold">#</div>
                    <h3 className="font-bold text-white text-xs uppercase tracking-wide">Palavra-chave</h3>
                </div>
                <div className="bg-[#0F1115] border border-white/5 rounded-lg p-3">
                    <span className="text-white font-medium text-sm break-words">{action.keyword}</span>
                </div>
              </div>
          )}

          {action.filters && (
             <div className="space-y-2">
                <div className="flex items-center gap-2 text-cyan-500">
                    <Filter className="w-3.5 h-3.5 stroke-[3px]" />
                    <h3 className="font-bold text-white text-xs uppercase tracking-wide">Filtros</h3>
                </div>
                <div className="bg-[#0F1115] border border-white/5 rounded-lg p-4 space-y-4">
                    
                    <div className="flex items-start gap-3">
                        <Calendar className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                        <div>
                            <span className="text-[10px] text-gray-500 block mb-0.5 font-bold uppercase">Período</span>
                            <span className="text-sm font-bold text-white">{action.filters.period}</span>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                        <div>
                            <span className="text-[10px] text-gray-500 block mb-0.5 font-bold uppercase">Estados</span>
                            <div className="flex gap-2 flex-wrap">
                                {action.filters.states.map(uf => (
                                    <span key={uf} className="text-[10px] font-bold text-cyan-500 bg-cyan-500/10 px-1.5 py-0.5 rounded border border-cyan-500/20">{uf}</span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Briefcase className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                        <div>
                            <span className="text-[10px] text-gray-500 block mb-0.5 font-bold uppercase">Cargos</span>
                            <span className="text-sm font-bold text-white leading-tight">{action.filters.roles}</span>
                        </div>
                    </div>

                </div>
             </div>
          )}

          {action.leadsCount !== undefined && (
            <div className="space-y-2">
                <h3 className="font-bold text-white text-xs uppercase tracking-wide">Total de Leads</h3>
                <div className="bg-gradient-to-r from-blue-600/10 to-cyan-500/10 border border-cyan-500/20 rounded-lg p-4 flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
                    <span className="text-2xl font-bold text-cyan-400">{action.leadsCount} leads</span>
                </div>
            </div>
          )}

        </div>

        <div className="border-t border-white/5 p-4 flex justify-end bg-[#16181D] rounded-b-xl shrink-0">
            <Button onClick={onClose} className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold px-6">
                Fechar
            </Button>
        </div>

      </div>
    </div>
  );
}