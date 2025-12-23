"use client";

import { useState } from "react";
import { Eye, Download, Mail, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { NotificationToast } from "@/components/ui/notification-toast";

const LEADS = [
  { id: 1, nome: "Ana Silva", email: "ana.silva@empresa.com", empresa: "Tech Solutions", cargo: "Gerente de TI" },
  { id: 2, nome: "Carlos Santos", email: "carlos.santos@startup.io", empresa: "Startup Inovação", cargo: "CEO" },
  { id: 3, nome: "Mariana Costa", email: "mariana@consultoria.com.br", empresa: "Consultoria Premium", cargo: "Diretora Comercial" },
  { id: 4, nome: "Roberto Oliveira", email: "roberto.o@industria.com", empresa: "Indústria XYZ", cargo: "Gerente de Compras" },
  { id: 5, nome: "Juliana Alves", email: "juliana@digital.agency", empresa: "Digital Agency", cargo: "Head de Marketing" },
  { id: 6, nome: "Fernando Lima", email: "fernando@retail.com.br", empresa: "Retail Corporation", cargo: "Coordenador de Vendas" },
];

interface ResultsViewProps {
  onGoToMessage: (selectedIds: number[]) => void;
}

export function ResultsView({ onGoToMessage }: ResultsViewProps) {
  const [selectedLeads, setSelectedLeads] = useState<number[]>([]);
  const [showToast, setShowToast] = useState(false);

  const toggleSelect = (id: number) => {
    setSelectedLeads(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedLeads.length === LEADS.length) {
      setSelectedLeads([]);
    } else {
      setSelectedLeads(LEADS.map(l => l.id));
    }
  };

  const handleExport = () => {
    setShowToast(true);
  };

  const hasSelection = selectedLeads.length > 0;
  const animClass = "animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both";

  return (
    <div className="space-y-6">
      
      <NotificationToast 
        isVisible={showToast} 
        onClose={() => setShowToast(false)}
        title="Exportação iniciada"
        message="Seu arquivo será baixado em instantes."
      />

      <div className={animClass}>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
            <h2 className="text-2xl font-bold text-white">Resultado da Consulta</h2>
            <p className="text-muted-foreground text-sm">{LEADS.length} leads encontrados</p>
            </div>

            <div className="flex items-center gap-3">
            <Button variant="outline" className="border-white/10 bg-transparent hover:bg-white/5 text-gray-300">
                <Eye className="w-4 h-4 mr-2" />
                Ver Análises
            </Button>

            <Button 
                variant="outline" 
                onClick={handleExport}
                disabled={!hasSelection}
                className={cn(
                "border-white/10 bg-transparent transition-all",
                !hasSelection ? "opacity-50 cursor-not-allowed text-gray-500" : "hover:bg-white/5 text-gray-300"
                )}
            >
                <Download className="w-4 h-4 mr-2" />
                Exportar
            </Button>

            <Button 
                disabled={!hasSelection}
                onClick={() => onGoToMessage(selectedLeads)}
                className={cn(
                "border-0 transition-all font-bold",
                !hasSelection 
                    ? "bg-[#1E2028] text-gray-500 cursor-not-allowed" 
                    : "bg-cyan-500 hover:bg-cyan-600 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                )}
            >
                <Mail className="w-4 h-4 mr-2" />
                Enviar Mensagem {hasSelection && `(${selectedLeads.length})`}
            </Button>
            </div>
        </div>
      </div>

      {hasSelection && (
        <div className="animate-in zoom-in-95 duration-300 flex items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3 text-sm text-cyan-400">
          <CheckCircle2 className="w-4 h-4" />
          <span className="font-semibold">{selectedLeads.length} lead selecionado</span>
        </div>
      )}

      <div className={cn(animClass, "rounded-xl border border-white/5 bg-[#16181D] overflow-hidden shadow-lg overflow-x-auto")} style={{ animationDelay: '100ms' }}>
        <table className="w-full text-sm text-left min-w-[700px]">
          <thead className="text-xs font-bold text-muted-foreground bg-[#1A1F29] border-b border-white/5">
            <tr>
              <th className="p-4 w-[50px]">
                <Checkbox 
                  checked={selectedLeads.length === LEADS.length && LEADS.length > 0}
                  onCheckedChange={toggleSelectAll}
                  className="border-white/20 data-[state=checked]:bg-cyan-500 data-[state=checked]:border-cyan-500 rounded-[4px]"
                />
              </th>
              <th className="p-4">Nome</th>
              <th className="p-4">E-mail</th>
              <th className="p-4">Empresa</th>
              <th className="p-4">Cargo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {LEADS.map((lead, index) => (
              <tr 
                key={lead.id} 
                style={{ animationDelay: `${(index + 1) * 75}ms` }}
                className={cn(
                  "transition-colors hover:bg-white/[0.02] animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-both",
                  selectedLeads.includes(lead.id) && "bg-cyan-500/[0.03]"
                )}
              >
                <td className="p-4">
                  <Checkbox 
                    checked={selectedLeads.includes(lead.id)}
                    onCheckedChange={() => toggleSelect(lead.id)}
                    className="border-white/20 data-[state=checked]:bg-cyan-500 data-[state=checked]:border-cyan-500 rounded-[4px]"
                  />
                </td>
                <td className="p-4 font-bold text-white">{lead.nome}</td>
                <td className="p-4 text-gray-400">{lead.email}</td>
                <td className="p-4 font-medium text-white">{lead.empresa}</td>
                <td className="p-4 text-gray-400">{lead.cargo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}