import { test } from "node:test";
import assert from "node:assert/strict";
import { abrirBanco } from "./db.js";
import { popular } from "./dados-exemplo.js";
import { resumoEventos, buscarEvento } from "./consultas.js";

function bancoDeTeste() {
  const db = abrirBanco(":memory:");
  popular(db);
  return db;
}

test("resumo lista os três eventos em ordem de data", () => {
  const nomes = resumoEventos(bancoDeTeste()).map((e) => e.nome);
  assert.deepEqual(nomes, [
    "Sunset Sessions",
    "Réveillon Maré Alta 2027",
    "Bloco Aurora — Carnaval 2027",
  ]);
});

test("resumo do Sunset Sessions soma despesas e pagamentos", () => {
  const sunset = resumoEventos(bancoDeTeste()).find(
    (e) => e.nome === "Sunset Sessions",
  );
  assert.equal(sunset.total_despesas, 2830000);
  assert.equal(sunset.total_pago, 2650000);
  assert.equal(sunset.a_pagar, 180000);
});

test("detalhe do evento traz o valor pago de cada despesa", () => {
  const db = bancoDeTeste();
  const reveillon = resumoEventos(db).find((e) =>
    e.nome.startsWith("Réveillon"),
  );
  const palco = buscarEvento(db, reveillon.id).despesas.find(
    (d) => d.descricao === "Palco e estrutura",
  );
  assert.equal(palco.pago_centavos, 4800000);
  assert.equal(palco.parcelas, 2);
});

test("resumo do Réveillon soma despesas e pagamentos sem duplicação", () => {
  const reveillon = resumoEventos(bancoDeTeste()).find(
    (e) => e.nome === "Réveillon Maré Alta 2027",
  );

  assert.equal(reveillon.total_despesas, 12320000);
  assert.equal(reveillon.total_pago, 11120000);
  assert.equal(reveillon.a_pagar, 1200000);
});
