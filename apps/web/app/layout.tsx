import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { APP_NAME } from "@redas/types";

import { AuthProvider } from "@/lib/auth-provider";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const studentTitle = APP_NAME.replace(" Admin", "");

export const metadata: Metadata = {
  title: {
    default: `${studentTitle} — Portal do aluno`,
    template: `%s · ${studentTitle}`,
  },
  description: "Portal do aluno — aulas, financeiro, redações e avisos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
