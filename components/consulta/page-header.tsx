import { Search } from "lucide-react";

export function PageHeader() {
  return (
    <div className="space-y-2">
      <h1 className="text-3xl font-semibold tracking-tight text-white">
        Consultar Leads
      </h1>
      <p className="text-muted-foreground text-base">
        Realize buscas por temas e palavras-chave para encontrar contatos que reagiram aos posts no LinkedIn.
      </p>
    </div>
  );
}