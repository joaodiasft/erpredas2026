export type MobileMeResponse =
  | {
      ok: true;
      user: {
        id: string;
        nome: string;
        email: string;
        role: string;
      };
      aluno: null | {
        id: string;
        matricula: string;
        turmas: { nome: string; curso: string; modalidade: string }[];
        proximaAula: null | {
          data: string;
          tema: string | null;
          status: string;
          turma: string;
        };
        pagamentoEmDestaque: null | {
          status: string;
          valor: string;
          vencimento: string;
        };
        ultimaRedacao: null | {
          tema: string;
          data: string;
          status: string;
        };
        avisos: { id: string; titulo: string; prioridade: string }[];
      };
    }
  | { ok: false; error: string };

export type MobileMeOk = Extract<MobileMeResponse, { ok: true }>;
