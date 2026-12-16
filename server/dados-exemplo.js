// Dados fictícios da Produtora Aurora. Valores em centavos.
export const EVENTOS = [
  {
    nome: 'Réveillon Maré Alta 2027',
    data: '2026-12-31',
    local: 'Ilha do Farol',
    despesas: [
      { descricao: 'Palco e estrutura', categoria: 'Estrutura', valor: 4800000, pagamentos: [2400000, 2400000] },
      { descricao: 'Som e iluminação', categoria: 'Técnica', valor: 3200000, pagamentos: [1000000, 1000000, 1200000] },
      { descricao: 'Cachê headliner', categoria: 'Artistas', valor: 2500000, pagamentos: [1250000, 1250000] },
      { descricao: 'Brigadistas', categoria: 'Segurança', valor: 150000, pagamentos: [75000, 75000] },
      { descricao: 'Gerador reserva', categoria: 'Estrutura', valor: 150000, pagamentos: [150000] },
      { descricao: 'Bar e insumos', categoria: 'Alimentos e bebidas', valor: 1200000, pagamentos: [] },
      { descricao: 'Limpeza pós-evento', categoria: 'Serviços', valor: 320000, pagamentos: [320000] },
    ],
  },
  {
    nome: 'Sunset Sessions',
    data: '2026-11-15',
    local: 'Mirante do Sol',
    despesas: [
      { descricao: 'Tenda e mobiliário', categoria: 'Estrutura', valor: 900000, pagamentos: [900000] },
      { descricao: 'Som', categoria: 'Técnica', valor: 650000, pagamentos: [650000] },
      { descricao: 'Cachês DJs', categoria: 'Artistas', valor: 1100000, pagamentos: [1100000] },
      { descricao: 'Fotógrafo', categoria: 'Serviços', valor: 180000, pagamentos: [] },
    ],
  },
  {
    nome: 'Bloco Aurora — Carnaval 2027',
    data: '2027-02-13',
    local: 'Praça Central',
    despesas: [
      { descricao: 'Trio elétrico', categoria: 'Estrutura', valor: 2200000, pagamentos: [] },
      { descricao: 'Abadás', categoria: 'Produção', valor: 860000, pagamentos: [] },
    ],
  },
];

export function popular(db) {
  const insEvento = db.prepare('INSERT INTO eventos (nome, data, local) VALUES (?, ?, ?)');
  const insDespesa = db.prepare(
    'INSERT INTO despesas (evento_id, descricao, categoria, valor_centavos) VALUES (?, ?, ?, ?)'
  );
  const insPagamento = db.prepare(
    'INSERT INTO pagamentos (despesa_id, data, metodo, valor_centavos) VALUES (?, ?, ?, ?)'
  );

  for (const evento of EVENTOS) {
    const { lastInsertRowid: eventoId } = insEvento.run(evento.nome, evento.data, evento.local);
    for (const d of evento.despesas) {
      const { lastInsertRowid: despesaId } = insDespesa.run(eventoId, d.descricao, d.categoria, d.valor);
      d.pagamentos.forEach((valor, i) => {
        insPagamento.run(despesaId, `2026-${String(9 + i).padStart(2, '0')}-10`, 'Pix', valor);
      });
    }
  }
}
