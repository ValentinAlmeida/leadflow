"use client";

import { useState } from "react";
import { ArrowLeft, Send, User, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const TEMPLATES = [
  {
    id: "follow-up",
    name: "Follow-up",
    subject: "Follow-up - Continuando nossa conversa",
    body: `Olá {{nome}},\n\nRetomando nossa última conversa sobre a {{empresa}}.\n\nGostaria de saber se há interesse em avançarmos.\n\nAguardo seu retorno!\n\nAtenciosamente,\nEquipe LeadFlow`
  },
  {
    id: "proposta",
    name: "Proposta Comercial",
    subject: "Proposta de Parceria - LeadFlow & {{empresa}}",
    body: `Olá {{nome}},\n\nSegue nossa proposta comercial para a {{empresa}}.\n\nEstamos à disposição.\n\nAbs,\nEquipe LeadFlow`
  },
  {
    id: "apresentacao",
    name: "Apresentação",
    subject: "Apresentação Institucional",
    body: `Oi {{nome}},\n\nGostaria de apresentar nossas soluções para a {{empresa}}.\n\nAbs.`
  }
];

interface Lead {
  id: number;
  nome: string;
  email: string;
  empresa: string;
  cargo: string;
}

interface MessageViewProps {
  leads: Lead[];
  onBack: () => void;
  onSend: () => void;
  isSending: boolean;
}

export function MessageView({ leads, onBack, onSend, isSending }: MessageViewProps) {
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleTemplateChange = (templateId: string) => {
    setSelectedTemplate(templateId);
    const template = TEMPLATES.find(t => t.id === templateId);
    if (template) {
      setSubject(template.subject);
      setMessage(template.body);
    }
  };

  const animClass = "animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both";

  return (
    <div className="space-y-6">
      
      <div className={animClass}>
        <div className="flex items-center gap-4">
            <Button 
            variant="ghost" 
            onClick={onBack}
            disabled={isSending}
            className="text-gray-400 hover:text-white hover:bg-white/5 -ml-2"
            >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar
            </Button>
            <div>
            <h2 className="text-2xl font-bold text-white">Enviar Mensagem</h2>
            <p className="text-muted-foreground text-sm">
                Configure e envie mensagens personalizadas para os leads selecionados.
            </p>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className={cn(animClass, "lg:col-span-2 space-y-6")} style={{ animationDelay: '100ms' }}>
          <Card className="border border-white/5 bg-[#16181D]">
            <CardContent className="p-6 space-y-6">
              
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-5 h-5 text-cyan-500" />
                <h3 className="font-bold text-white">Configurar Mensagem</h3>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white">Template</label>
                <select
                  value={selectedTemplate}
                  onChange={(e) => handleTemplateChange(e.target.value)}
                  disabled={isSending}
                  className="w-full h-12 rounded-lg border border-white/5 bg-[#1A1F29] px-3 text-sm text-white focus:border-cyan-500 focus:outline-none transition-colors disabled:opacity-50"
                >
                  <option value="" disabled>Selecione um template...</option>
                  {TEMPLATES.map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white">Assunto</label>
                <Input 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  disabled={isSending}
                  placeholder="Digite o assunto do e-mail..." 
                  className="h-12 bg-[#1A1F29] border-white/5 focus:border-cyan-500 rounded-lg text-white disabled:opacity-50" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white">Mensagem</label>
                <Textarea 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={isSending}
                  placeholder="Digite a mensagem..." 
                  className="min-h-[250px] bg-[#1A1F29] border-white/5 focus:border-cyan-500 rounded-lg text-white resize-y text-base leading-relaxed p-4 disabled:opacity-50" 
                />
                
                <p className="text-xs text-muted-foreground mt-2">
                  Utilize as variáveis: 
                  <span className="inline-block bg-white/5 px-1.5 py-0.5 rounded text-cyan-400 font-mono mx-1">{'{{nome}}'}</span>, 
                  <span className="inline-block bg-white/5 px-1.5 py-0.5 rounded text-cyan-400 font-mono mx-1">{'{{empresa}}'}</span>, 
                  <span className="inline-block bg-white/5 px-1.5 py-0.5 rounded text-cyan-400 font-mono mx-1">{'{{cargo}}'}</span>
                </p>
              </div>

              <Button 
                onClick={onSend}
                disabled={isSending || !subject || !message} 
                className="w-full h-12 bg-cyan-500 hover:bg-cyan-600 text-white font-bold rounded-lg shadow-[0_0_20px_rgba(6,182,212,0.2)] disabled:opacity-70 disabled:cursor-not-allowed transition-all"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Enviar Mensagens
                  </>
                )}
              </Button>

            </CardContent>
          </Card>
        </div>

        <div className={cn(animClass, "lg:col-span-1 space-y-6")} style={{ animationDelay: '200ms' }}>
          <Card className="border border-white/5 bg-[#16181D]">
            <CardContent className="p-6 space-y-6">
              
              <div className="flex items-center gap-2 mb-2">
                <User className="w-5 h-5 text-cyan-500" />
                <h3 className="font-bold text-white">Destinatários</h3>
              </div>

              <div className="bg-[#1A1F29] border border-white/5 rounded-lg p-4">
                <span className="text-3xl font-bold text-white block">{leads.length}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Leads selecionados</span>
              </div>

              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {leads.map((lead) => (
                  <div key={lead.id} className="p-3 rounded-lg bg-[#1A1F29] border border-white/5 hover:border-white/10 transition-colors">
                    <p className="text-sm font-bold text-white">{lead.nome}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{lead.email}</p>
                    <p className="text-[10px] text-cyan-500 mt-1 font-medium">{lead.empresa}</p>
                  </div>
                ))}
              </div>

            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}