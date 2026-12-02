import { formatPricingMoney } from "./consultation-pricing.ts";

export const CONSULTATION_SERVICES = [
  { id: "operacao", title: "Funcionamento do negócio", description: "Análise da operação, das fontes de receita e do caminho entre venda, execução e recebimento." },
  { id: "conferencia", title: "Organização e conferência financeira", description: "Conferência de documentos, extratos e lançamentos; identificação e tratamento das diferenças entre banco e sistema, com conciliação das contas e dos períodos definidos na proposta." },
  { id: "recebimentos", title: "Vendas e recebimentos", description: "Organização dos valores a receber, vencimentos, recebimentos e atrasos; definição da rotina de acompanhamento das cobranças." },
  { id: "gastos", title: "Gastos e compromissos", description: "Organização das contas a pagar, despesas, fornecedores e parcelas; separação entre gastos da empresa e retiradas dos sócios." },
  { id: "resultados", title: "Custos, margens e resultados", description: "Análise dos custos e resultados por unidade, serviço ou produto; avaliação das margens e revisão dos preços conforme a atividade e os dados disponíveis." },
  { id: "caixa", title: "Caixa e endividamento", description: "Controle e projeção do caixa, levantamento dos empréstimos e avaliação dos compromissos e da necessidade de capital de giro." },
  { id: "rotinas", title: "Rotinas e responsabilidades", description: "Implantação e ajuste dos controles financeiros, definição dos responsáveis e orientação da equipe para manter as informações atualizadas." },
  { id: "acompanhamento", title: "Planejamento e acompanhamento mensal", description: "Apresentação e explicação dos números, definição das melhorias, acompanhamento das ações e ajustes durante o período contratado." },
] as const;

export const CONSULTATION_SCOPE_NOTE = "A proposta define as empresas e unidades atendidas, as contas e os períodos analisados, as responsabilidades e o prazo do projeto. Serviços contábeis, fiscais, de pessoal e desenvolvimento de sistemas são incluídos quando previstos expressamente na contratação.";
export const CONSULTATION_RENEWAL_NOTE = "A continuidade após o término do projeto recebe nova proposta, com serviços, prazo e investimento definidos para o próximo ciclo.";

type PricingResult = { entry: bigint; installment: bigint; total: bigint };

export function formatConsultationProposal(company: string, selectedIds: readonly string[], pricing: PricingResult | null): string {
  const selected = CONSULTATION_SERVICES.filter(service => selectedIds.includes(service.id));
  if (!selected.length) throw new Error("Selecione pelo menos um serviço para compor a proposta.");
  const parts = ["Proposta de consultoria financeira", ...(company.trim() ? ["Empresa: " + company.trim()] : []), "O que será feito na empresa:"];
  for (const service of selected) parts.push(service.title + "\n(" + service.description + ")");
  parts.push(CONSULTATION_SCOPE_NOTE);
  if (pricing) parts.push("Investimento do projeto\nEntrada: " + formatPricingMoney(pricing.entry) + "\n5 parcelas mensais de " + formatPricingMoney(pricing.installment) + "\nTotal do projeto: " + formatPricingMoney(pricing.total));
  parts.push(CONSULTATION_RENEWAL_NOTE);
  return parts.join("\n\n");
}
