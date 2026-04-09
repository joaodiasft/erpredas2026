import { APP_NAME } from "@redas/types";

import { LoginForm } from "@/components/auth/login-form";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 p-4">
      <div className="mb-6 text-center">
        <p className="text-sm font-medium text-primary">{APP_NAME}</p>
        <p className="text-xs text-muted-foreground">Acesso ao painel web</p>
      </div>
      <LoginForm />
    </div>
  );
}
