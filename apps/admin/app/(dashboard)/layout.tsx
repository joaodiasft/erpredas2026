import { redirect } from "next/navigation";

import { AdminShell } from "@/components/layout/admin-shell";

export const dynamic = "force-dynamic";
import { canAccessAdminPanel } from "@/lib/rbac";
import { getSessionUser } from "@/lib/session";

export default async function DashboardGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }
  if (!canAccessAdminPanel(user.role)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-2 p-8 text-center">
        <p className="text-lg font-medium">Acesso restrito</p>
        <p className="max-w-md text-sm text-muted-foreground">
          Este painel é para administradores e professores. Alunos e responsáveis utilizam o
          aplicativo mobile.
        </p>
      </div>
    );
  }

  return (
    <AdminShell user={{ nome: user.nome, email: user.email, role: user.role }}>{children}</AdminShell>
  );
}
