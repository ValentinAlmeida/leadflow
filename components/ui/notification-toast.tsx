"use client";

import { CheckCircle2, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface NotificationToastProps {
  isVisible: boolean;
  onClose: () => void;
  title: string;
  message: string;
  type?: "default" | "success";
}

export function NotificationToast({ isVisible, onClose, title, message, type = "default" }: NotificationToastProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        setTimeout(onClose, 300);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible && !show) return null;

  return (
    <div
      className={cn(
        "fixed top-24 right-6 z-[100] flex items-start gap-3 rounded-lg border bg-[#16181D] p-4 shadow-2xl transition-all duration-300 transform",
        show ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0",
        type === "success" ? "border-green-500/20" : "border-white/10"
      )}
    >
      <div className={cn(
        "mt-0.5 rounded-full p-0.5 flex items-center justify-center",
        type === "success" 
          ? "bg-transparent border-2 border-green-500 text-green-500 h-5 w-5"
          : "bg-white text-black h-4 w-4"
      )}>
        {type === "success" ? <Check className="h-3 w-3 stroke-[3px]" /> : <CheckCircle2 className="h-3 w-3" />}
      </div>
      
      <div className="flex flex-col gap-0.5">
        <h4 className="text-sm font-bold text-white leading-none">{title}</h4>
        <p className="text-xs text-muted-foreground">{message}</p>
      </div>
    </div>
  );
}