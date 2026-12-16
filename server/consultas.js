// Consultas usadas pela API. Valores sempre em centavos.

// export function resumoEventos(db) {
//   return db
//     .prepare(
//       `SELECT
//          e.id,
//          e.nome,
//          e.data,
//          e.local,
//          COALESCE(SUM(d.valor_centavos), 0) AS total_despesas,
//          COALESCE(SUM(p.valor_centavos), 0) AS total_pago
//        FROM eventos e
//        LEFT JOIN despesas d ON d.evento_id = e.id
//        LEFT JOIN pagamentos p ON p.despesa_id = d.id
//        GROUP BY e.id
//        ORDER BY e.data`,
//     )
//     .all()
//     .map((linha) => ({
//       ...linha,
//       a_pagar: linha.total_despesas - linha.total_pago,
//     }));
// }

export function resumoEventos(db) {
  return db
    .prepare(
      `SELECT
         e.id,
         e.nome,
         e.data,
         e.local,
         COALESCE(d.total_despesas, 0) AS total_despesas,
         COALESCE(p.total_pago, 0) AS total_pago
       FROM eventos e
       LEFT JOIN (
         SELECT
           evento_id,
           SUM(valor_centavos) AS total_despesas
         FROM despesas
         GROUP BY evento_id
       ) d ON d.evento_id = e.id
       LEFT JOIN (
         SELECT
           d.evento_id,
           SUM(p.valor_centavos) AS total_pago
         FROM despesas d
         INNER JOIN pagamentos p
           ON p.despesa_id = d.id
         GROUP BY d.evento_id
       ) p ON p.evento_id = e.id
       ORDER BY e.data`,
    )
    .all()
    .map((linha) => ({
      ...linha,
      a_pagar: linha.total_despesas - linha.total_pago,
    }));
}

export function buscarEvento(db, id) {
  const evento = db
    .prepare("SELECT id, nome, data, local FROM eventos WHERE id = ?")
    .get(id);
  if (!evento) return null;

  const despesas = db
    .prepare(
      `SELECT
         d.id,
         d.descricao,
         d.categoria,
         d.valor_centavos,
         COALESCE((SELECT SUM(p.valor_centavos) FROM pagamentos p WHERE p.despesa_id = d.id), 0) AS pago_centavos,
         (SELECT COUNT(*) FROM pagamentos p WHERE p.despesa_id = d.id) AS parcelas
       FROM despesas d
       WHERE d.evento_id = ?
       ORDER BY d.id`,
    )
    .all(id);

  return { ...evento, despesas };
}

export function criarDespesa(
  db,
  eventoId,
  { descricao, categoria, valor_centavos },
) {
  const { lastInsertRowid } = db
    .prepare(
      "INSERT INTO despesas (evento_id, descricao, categoria, valor_centavos) VALUES (?, ?, ?, ?)",
    )
    .run(eventoId, descricao, categoria, valor_centavos);
  return Number(lastInsertRowid);
}

export function registrarPagamento(
  db,
  despesaId,
  { data, metodo, valor_centavos },
) {
  const { lastInsertRowid } = db
    .prepare(
      "INSERT INTO pagamentos (despesa_id, data, metodo, valor_centavos) VALUES (?, ?, ?, ?)",
    )
    .run(despesaId, data, metodo, valor_centavos);
  return Number(lastInsertRowid);
}
