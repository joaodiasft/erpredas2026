"use server";

import { Prisma, StatusPagamento, TipoPagamento } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auditFromUser } from "@/lib/audit";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/rbac";
import { requireSessionUser } from "@/lib/session";

const schema = z.object({
  alunoId: z.string().uuid(),
  valor: z.coerce.number().positive(),
  tipo: z.nativeEnum(TipoPagamento),
  status: z.nativeEnum(StatusPagamento),
  dataVencimento: z.string().min(1),
  observacao: z.string().optional(),
});

export async function createPagamento(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const parsed = schema.safeParse({
    alunoId: String(formData.get("alunoId") ?? ""),
    valor: formData.get("valor"),
    tipo: String(formData.get("tipo") ?? "") as TipoPagamento,
    status: String(formData.get("status") ?? "") as StatusPagamento,
    dataVencimento: String(formData.get("dataVencimento") ?? ""),
    observacao: formData.get("observacao") ? String(formData.get("observacao")) : undefined,
  });
  if (!parsed.success) throw new Error("Dados inválidos.");
  const venc = new Date(parsed.data.dataVencimento);
  const valor = new Prisma.Decimal(parsed.data.valor);

  await prisma.pagamento.create({
    data: {
      alunoId: parsed.data.alunoId,
      valor,
      tipo: parsed.data.tipo,
      status: parsed.data.status,
      dataVencimento: venc,
      observacao: parsed.data.observacao,
    },
  });
  await auditFromUser(user, {
    action: "CREATE",
    entity: "Pagamento",
    newValue: { alunoId: parsed.data.alunoId, valor: parsed.data.valor },
  });
  revalidatePath("/pagamentos");
}

const updateSchema = z.object({
  id: z.string().uuid(),
  status: z.nativeEnum(StatusPagamento),
  dataPagamento: z.string().optional(),
});

export async function updatePagamentoStatus(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const parsed = updateSchema.safeParse({
    id: String(formData.get("id") ?? ""),
    status: String(formData.get("status") ?? "") as StatusPagamento,
    dataPagamento: formData.get("dataPagamento")
      ? String(formData.get("dataPagamento"))
      : undefined,
  });
  if (!parsed.success) throw new Error("Dados inválidos.");
  const old = await prisma.pagamento.findUnique({ where: { id: parsed.data.id } });
  if (!old) throw new Error("Pagamento não encontrado.");

  const dataPagamento =
    parsed.data.status === "PAGO"
      ? parsed.data.dataPagamento
        ? new Date(parsed.data.dataPagamento)
        : new Date()
      : null;

  await prisma.pagamento.update({
    where: { id: parsed.data.id },
    data: {
      status: parsed.data.status,
      dataPagamento,
    },
  });
  await auditFromUser(user, {
    action: "UPDATE",
    entity: "Pagamento",
    oldValue: { id: old.id, status: old.status },
    newValue: { id: parsed.data.id, status: parsed.data.status },
  });
  revalidatePath("/pagamentos");
}
