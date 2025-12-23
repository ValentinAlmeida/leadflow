"use client";

import { useState } from "react";
import { Search, Download, Eye, Mail, Search as SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { NotificationToast } from "@/components/ui/notification-toast";
import { ActionDetailsModal } from "./action-details-modal";

const HISTORY_DATA = [
  { 
    id: 1, type: 'CONSULTA', title: 'Consulta de palavra-chave', user: 'Gabriel Freire', date: '10/11/2025 14:35:22', 
    keyword: 'inteligência artificial', leadsCount: 42,
    filters: { period: '01/10/2025 até 10/11/2025', states: ['SP', 'RJ', 'MG'], roles: 'CEO, CTO, Diretor de Tecnologia' }
  },
  { id: 2, type: 'MENSAGEM', subType: 'WhatsApp', title: 'Envio de mensagem via WhatsApp', user: 'Gabriel Freire', date: '10/11/2025 11:20:18' },
  { id: 3, type: 'CONSULTA', title: 'Consulta de palavra-chave', user: 'Gabriel Freire', date: '09/11/2025 16:42:55', keyword: 'marketing digital', leadsCount: 128 },
  { id: 4, type: 'MENSAGEM', subType: 'E-mail', title: 'Envio de mensagem via E-mail', user: 'Gabriel Freire', date: '09/11/2025 09:15:33' },
  { id: 5, type: 'CONSULTA', title: 'Consulta de palavra-chave', user: 'Gabriel Freire', date: '08/11/2025 14:28:10', keyword: 'startups fintech', leadsCount: 15 },
  { id: 6, type: 'MENSAGEM', subType: 'LinkedIn', title: 'Envio de mensagem via LinkedIn', user: 'Gabriel Freire', date: '07/11/2025 10:55:47' },
  { id: 7, type: 'CONSULTA', title: 'Consulta de palavra-chave', user: 'Gabriel Freire', date: '06/11/2025 15:18:29', keyword: 'ecommerce brasil', leadsCount: 200 },
  { id: 8, type: 'MENSAGEM', subType: 'WhatsApp', title: 'Envio de mensagem via WhatsApp', user: 'Gabriel Freire', date: '05/11/2025 13:42:15' },
] as const;

export function HistoryView() {
  const [showToast, setShowToast] = useState(false);
  const [selectedAction, setSelectedAction] = useState<typeof HISTORY_DATA[number] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleExport = () => {
    setShowToast(true);
  };

  const handleOpenDetails = (action: typeof HISTORY_DATA[number]) => {
    setSelectedAction(action);
    setIsModalOpen(true);
  };

  const animBase = "animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both";

  return (
    <div className="space-y-6">
      
      <NotificationToast 
        isVisible={showToast} 
        onClose={() => setShowToast(false)}
        title="Exportação iniciada"
        message="Arquivo CSV será baixado em instantes."
      />

      <ActionDetailsModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        action={selectedAction}
      />

      <div className={cn(animBase, "flex flex-col md:flex-row gap-4 items-center justify-between")}>
        <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
                placeholder="Busque por texto, usuário ou número..." 
                className="pl-9 h-10 bg-[#16181D] border-white/5 text-white placeholder:text-muted-foreground/50 rounded-lg focus:border-cyan-500"
            />
        </div>
        <Button 
            variant="outline" 
            onClick={handleExport}
            className="border-white/10 bg-[#16181D] hover:bg-white/5 text-gray-300"
        >
            <Download className="w-4 h-4 mr-2" />
            Exportar CSV
        </Button>
      </div>

      <div className={cn(animBase, "rounded-xl border border-white/5 bg-[#16181D] overflow-hidden shadow-lg overflow-x-auto")} style={{ animationDelay: '100ms' }}>
        <table className="w-full text-sm text-left min-w-[800px]">
            <thead className="text-xs font-bold text-muted-foreground bg-[#1A1F29] border-b border-white/5">
                <tr>
                    <th className="p-4 pl-6">Ação Executada</th>
                    <th className="p-4">Data e Hora</th>
                    <th className="p-4">Usuário</th>
                    <th className="p-4 text-right pr-6">Detalhes</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
                {HISTORY_DATA.map((action, index) => (
                    <tr 
                        key={action.id}
                        style={{ animationDelay: `${(index + 1) * 75}ms` }}
                        className="group hover:bg-white/[0.02] transition-colors animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-both"
                    >
                        <td className="p-4 pl-6">
                            <div className="flex items-center gap-3">
                                {action.type === 'CONSULTA' ? (
                                    <SearchIcon className="w-4 h-4 text-gray-400" />
                                ) : (
                                    <Mail className="w-4 h-4 text-gray-400" />
                                )}
                                <span className="font-medium text-white">{action.title}</span>
                                <span className={cn(
                                    "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide ml-2",
                                    action.type === 'CONSULTA' 
                                        ? "bg-blue-500/10 text-blue-500 border border-blue-500/20" 
                                        : "bg-purple-500/10 text-purple-500 border border-purple-500/20"
                                )}>
                                    {action.type === 'CONSULTA' ? 'Consulta' : 'Envio de Mensagem'}
                                </span>
                            </div>
                        </td>
                        <td className="p-4 text-gray-400 font-medium">{action.date}</td>
                        <td className="p-4 text-white font-bold">{action.user}</td>
                        <td className="p-4 text-right pr-6">
                            <button 
                                onClick={() => handleOpenDetails(action)}
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-500 hover:text-cyan-400 transition-colors opacity-80 group-hover:opacity-100"
                            >
                                <Eye className="w-3.5 h-3.5" />
                                Ver Detalhes
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        
        <div className="p-4 border-t border-white/5 bg-[#1A1F29]/50 text-center text-xs text-muted-foreground font-medium">
            Exibindo {HISTORY_DATA.length} de {HISTORY_DATA.length} ações
        </div>
      </div>

    </div>
  );
}