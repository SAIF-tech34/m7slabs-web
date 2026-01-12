import * as React from "react";
import { cn } from "@/lib/utils"; // optional: if you have a className merge util

export function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-[var(--color-border)] bg-[linear-gradient(135deg,var(--color-surface),var(--surface-soft))] shadow-lg shadow-[rgba(77,180,254,0.12)] transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[rgba(77,180,254,0.2)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("p-8", className)} {...props}>
      {children}
    </div>
  );
}

export function CardContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("px-8 pb-8", className)} {...props}>
      {children}
    </div>
  );
}
