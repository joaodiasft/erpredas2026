import { APP_NAME } from "@redas/types";

import { LoginForm } from "@/components/login-form";

export const dynamic = "force-dynamic";

const studentTitle = APP_NAME.replace(" Admin", "");

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 p-4">
      <div className="mb-6 text-center">
        <p className="text-sm font-semibold text-primary">{studentTitle}</p>
        <p className="text-xs text-muted-foreground">Portal do aluno — acesso web</p>
      </div>
      <LoginForm />
    </div>
  );
}
