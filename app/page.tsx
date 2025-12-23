"use client";

import { useState } from "react";
import { PageHeader } from "@/components/consulta/page-header";
import { SearchCard } from "@/components/consulta/search-card";
import { FilterToggle } from "@/components/consulta/filter-toggle";
import { FiltersContainer } from "@/components/consulta/filters-container";
import { ConsultButton } from "@/components/consulta/consult-button";
import { LoadingModal } from "@/components/consulta/loading-modal";
import { ResultsView } from "@/components/consulta/results-view";
import { MessageView } from "@/components/consulta/message-view";
import { NotificationToast } from "@/components/ui/notification-toast";

export const LEADS_DATA = [
  { id: 1, nome: "Ana Silva", email: "ana.silva@empresa.com", empresa: "Tech Solutions", cargo: "Gerente de TI" },
  { id: 2, nome: "Carlos Santos", email: "carlos.santos@startup.io", empresa: "Startup Inovação", cargo: "CEO" },
  { id: 3, nome: "Mariana Costa", email: "mariana@consultoria.com.br", empresa: "Consultoria Premium", cargo: "Diretora Comercial" },
  { id: 4, nome: "Roberto Oliveira", email: "roberto.o@industria.com", empresa: "Indústria XYZ", cargo: "Gerente de Compras" },
  { id: 5, nome: "Juliana Alves", email: "juliana@digital.agency", empresa: "Digital Agency", cargo: "Head de Marketing" },
  { id: 6, nome: "Fernando Lima", email: "fernando@retail.com.br", empresa: "Retail Corporation", cargo: "Coordenador de Vendas" },
];

export default function ConsultaPage() {
  const [currentView, setCurrentView] = useState<'search' | 'results' | 'message'>('search');
  
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  
  const [leadsToMessage, setLeadsToMessage] = useState<typeof LEADS_DATA>([]);
  const [toastState, setToastState] = useState<{ visible: boolean; title: string; message: string; type: "default" | "success" }>({
    visible: false, title: "", message: "", type: "default"
  });

  const [dateStart, setDateStart] = useState<Date>();
  const [dateEnd, setDateEnd] = useState<Date>();
  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [jobTitle, setJobTitle] = useState("");

  const isSearchDisabled = searchTerm.trim().length === 0;

  const toggleState = (uf: string) => {
    setSelectedStates(prev => prev.includes(uf) ? prev.filter(item => item !== uf) : [...prev, uf]);
  };

  const clearFilters = () => {
    setSelectedStates([]); setDateStart(undefined); setDateEnd(undefined); setJobTitle("");
  };

  const resetAll = () => {
    setSearchTerm("");
    clearFilters();
    setLeadsToMessage([]);
    setCurrentView('search');
  };

  const handleConsultar = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setCurrentView('results');
    }, 4000);
  };

  const handleGoToMessage = (selectedIds: number[]) => {
    const selectedLeadsFull = LEADS_DATA.filter(lead => selectedIds.includes(lead.id));
    setLeadsToMessage(selectedLeadsFull);
    setCurrentView('message');
  };

  const handleSendMessage = () => {
    setIsSendingMessage(true);
    setTimeout(() => {
        setIsSendingMessage(false);
        setToastState({
            visible: true,
            title: "Mensagens enviadas com sucesso!",
            message: `${leadsToMessage.length} mensagens foram enviadas.`,
            type: "success"
        });
        setTimeout(() => {
            resetAll();
        }, 2500);
    }, 2000);
  };

  const closeToast = () => setToastState(prev => ({ ...prev, visible: false }));

  const animClass = "animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both";

  return (
    <div className="flex flex-col gap-6 p-6 md:p-10 max-w-6xl mx-auto pb-32 relative">
      
      {isLoading && <LoadingModal />}

      <NotificationToast 
        isVisible={toastState.visible} 
        onClose={closeToast}
        title={toastState.title}
        message={toastState.message}
        type={toastState.type}
      />

      {currentView === 'search' && (
        <>
          <div className={animClass}>
            <PageHeader />
          </div>

          <div className={animClass} style={{ animationDelay: '100ms' }}>
            <SearchCard value={searchTerm} onChange={setSearchTerm} />
          </div>

          <div className={animClass} style={{ animationDelay: '200ms' }}>
            <FilterToggle isOpen={showFilters} onToggle={() => setShowFilters(!showFilters)} />
          </div>

          {showFilters && (
            <div className={animClass} style={{ animationDelay: '300ms' }}>
                <FiltersContainer
                  dateStart={dateStart} setDateStart={setDateStart}
                  dateEnd={dateEnd} setDateEnd={setDateEnd}
                  selectedStates={selectedStates} onToggleState={toggleState}
                  jobTitle={jobTitle} setJobTitle={setJobTitle}
                  onClear={clearFilters} onApply={() => {}}
                />
            </div>
          )}

          <div className={animClass} style={{ animationDelay: showFilters ? '400ms' : '300ms' }}>
            <ConsultButton disabled={isSearchDisabled || isLoading} onClick={handleConsultar} />
          </div>
        </>
      )}

      {currentView === 'results' && (
        <>
           <ResultsView onGoToMessage={handleGoToMessage} />
           
           <div className={`${animClass} flex justify-center mt-8`} style={{ animationDelay: '600ms' }}>
             <button onClick={() => setCurrentView('search')} className="text-sm text-muted-foreground hover:text-white underline">
               Realizar nova consulta
             </button>
           </div>
        </>
      )}

      {currentView === 'message' && (
        <MessageView 
          leads={leadsToMessage} 
          onBack={() => setCurrentView('results')}
          onSend={handleSendMessage}
          isSending={isSendingMessage}
        />
      )}

    </div>
  );
}