"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { APP_NAME } from "@redas/types";

const title = APP_NAME.replace(" Admin", "");

export function SiteHeader() {
  const pathname = usePathname();
  const link = (href: string, label: string) => (
    <Link
      href={href}
      className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
        pathname === href ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="text-sm font-semibold text-primary">
          {title}
        </Link>
        <nav className="flex items-center gap-1">
          {link("/", "Início")}
          {link("/perfil", "Perfil")}
        </nav>
      </div>
    </header>
  );
}
