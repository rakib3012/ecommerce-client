import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 text-white shadow-md shadow-indigo-500/25 transition-transform duration-200 group-hover:scale-105">
        <ShoppingBag className="size-4.5" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="bg-gradient-to-r from-slate-900 via-indigo-900 to-indigo-600 bg-clip-text text-lg font-extrabold tracking-tight text-transparent dark:from-white dark:via-indigo-200 dark:to-cyan-400">
          Atelier
        </span>
        <span className="text-[10px] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
          Dhaka
        </span>
      </span>
    </span>
  );
}
