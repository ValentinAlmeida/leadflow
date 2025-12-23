import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "LeadFlow",
  description: "Gestão Inteligente de Leads",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={cn("min-h-screen bg-background font-sans antialiased text-foreground selection:bg-blue-500/30", poppins.className)}>
        
        <Header />

        <div className="hidden md:flex">
          <Sidebar />
        </div>

        <main className="transition-all duration-300 ml-0 md:ml-72 min-h-screen pt-20 pb-12 px-4 md:px-8 bg-background relative z-0">
          {children}
        </main>

      </body>
    </html>
  );
}