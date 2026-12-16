async function pedir(caminho, opcoes = {}) {
  const resposta = await fetch(`/api${caminho}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opcoes,
  });
  const corpo = await resposta.json();
  if (!resposta.ok) throw new Error(corpo.erro ?? 'Erro inesperado');
  return corpo;
}

export const api = {
  listarEventos: () => pedir('/eventos'),
  buscarEvento: (id) => pedir(`/eventos/${id}`),
  criarDespesa: (eventoId, dados) =>
    pedir(`/eventos/${eventoId}/despesas`, { method: 'POST', body: JSON.stringify(dados) }),
  registrarPagamento: (despesaId, dados) =>
    pedir(`/despesas/${despesaId}/pagamentos`, { method: 'POST', body: JSON.stringify(dados) }),
};
