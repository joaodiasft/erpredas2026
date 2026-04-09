"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { UserRole } from "@prisma/client";

import { APP_NAME } from "@redas/types";

import { signOutAction } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NavItem = { href: string; label: string; roles: UserRole[] };

const NAV: NavItem[] = [
  { href: "/", label: "Dashboard", roles: ["ADMIN", "PROFESSOR"] },
  { href: "/alunos", label: "Alunos", roles: ["ADMIN", "PROFESSOR"] },
  { href: "/turmas", label: "Turmas", roles: ["ADMIN", "PROFESSOR"] },
  { href: "/cursos", label: "Cursos", roles: ["ADMIN"] },
  { href: "/pagamentos", label: "Pagamentos", roles: ["ADMIN"] },
  { href: "/frequencia", label: "Frequência", roles: ["ADMIN", "PROFESSOR"] },
  { href: "/aulas", label: "Aulas", roles: ["ADMIN", "PROFESSOR"] },
  { href: "/redacoes", label: "Redações", roles: ["ADMIN"] },
  { href: "/avisos", label: "Avisos", roles: ["ADMIN", "PROFESSOR"] },
  { href: "/notificacoes", label: "Notificações", roles: ["ADMIN"] },
  { href: "/relatorios", label: "Relatórios", roles: ["ADMIN"] },
  { href: "/auditoria", label: "Auditoria", roles: ["ADMIN"] },
  { href: "/configuracoes", label: "Configurações", roles: ["ADMIN"] },
];

export function AdminShell({
  children,
  user,
}: {
  children: React.ReactNode;
  user: { nome: string; email: string; role: UserRole };
}) {
  const pathname = usePathname();
  const items = NAV.filter((n) => n.roles.includes(user.role));

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-60 shrink-0 border-r bg-muted/30 md:block">
        <div className="flex h-14 items-center border-b px-4">
          <span className="text-sm font-semibold tracking-tight text-primary">{APP_NAME}</span>
        </div>
        <nav className="flex flex-col gap-0.5 p-2 text-sm">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 transition-colors hover:bg-accent hover:text-accent-foreground",
                pathname === item.href && "bg-accent text-accent-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between gap-4 border-b px-4 md:px-6">
          <h1 className="truncate text-lg font-semibold">Painel administrativo</h1>
          <div className="flex items-center gap-2 text-sm">
            <span className="hidden text-muted-foreground sm:inline">
              {user.nome} · {user.role}
            </span>
            <form action={signOutAction}>
              <Button type="submit" variant="outline" size="sm">
                Sair
              </Button>
            </form>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
