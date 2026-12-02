import test from "node:test";
import assert from "node:assert/strict";
import { CONSULTATION_SERVICES, formatConsultationProposal } from "../src/consultation-scope.ts";
import { calculateConsultation } from "../src/consultation-pricing.ts";

test("proposta combina serviços escolhidos e os mesmos valores da simulação", () => {
  const text = formatConsultationProposal("  Empresa Exemplo  ", ["operacao", "caixa"], calculateConsultation("60000", "6,63", "30"));
  assert.ok(text.includes("Empresa: Empresa Exemplo"));
  assert.ok(text.includes("Funcionamento do negócio"));
  assert.ok(text.includes("Caixa e endividamento"));
  assert.ok(!text.includes("Custos, margens e resultados"));
  assert.ok(text.includes("Entrada: R$ 5.967,00"));
  assert.ok(text.includes("5 parcelas mensais de R$ 3.978,00"));
  assert.ok(text.includes("Total do projeto: R$ 25.857,00"));
});
test("apresentação pode ser copiada sem nome ou cálculo e sem valores inventados", () => {
  const text = formatConsultationProposal("", CONSULTATION_SERVICES.map(service => service.id), null);
  assert.ok(!text.includes("Empresa:"));
  assert.ok(!text.includes("R$"));
  assert.ok(text.includes("Vendas e recebimentos"));
  assert.ok(text.includes("nova proposta"));
});
test("sem serviços selecionados não é gerada proposta vazia", () => {
  assert.throws(() => formatConsultationProposal("Exemplo", [], null), /Selecione/);
});
