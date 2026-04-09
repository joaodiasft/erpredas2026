"use client";

import { useAuth } from "@/lib/auth-provider";

export default function PerfilPage() {
  const { session, signOut } = useAuth();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Perfil</h1>
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <p className="text-sm text-foreground">
          <span className="font-semibold text-muted-foreground">E-mail: </span>
          {session?.user.email ?? "—"}
        </p>
        <p className="mt-3 text-sm text-foreground">
          <span className="font-semibold text-muted-foreground">ID: </span>
          {session?.user.id ? `${session.user.id.slice(0, 8)}…` : "—"}
        </p>
        <button
          type="button"
          onClick={() => void signOut()}
          className="mt-8 w-full max-w-xs rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Sair
        </button>
      </div>
    </div>
  );
}
