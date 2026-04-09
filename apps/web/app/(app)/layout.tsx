import { SiteHeader } from "@/components/site-header";

export default function AppSectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/40">
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-4 py-8">{children}</main>
    </div>
  );
}
