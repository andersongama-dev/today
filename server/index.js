import express from 'express';
import { existsSync } from 'node:fs';
import { abrirBanco } from './db.js';
import { popular } from './dados-exemplo.js';
import { resumoEventos, buscarEvento, criarDespesa, registrarPagamento } from './consultas.js';

const CAMINHO = 'data/aurora.db';
const bancoNovo = !existsSync(CAMINHO);
const db = abrirBanco(CAMINHO);
if (bancoNovo) popular(db);

const app = express();
app.use(express.json());

function centavosValidos(valor) {
  return Number.isInteger(valor) && valor > 0;
}

app.get('/api/eventos', (_req, res) => {
  res.json(resumoEventos(db));
});

app.get('/api/eventos/:id', (req, res) => {
  const evento = buscarEvento(db, Number(req.params.id));
  if (!evento) return res.status(404).json({ erro: 'Evento não encontrado' });
  res.json(evento);
});

app.post('/api/eventos/:id/despesas', (req, res) => {
  const { descricao, categoria, valor_centavos } = req.body ?? {};
  if (!descricao || !categoria || !centavosValidos(valor_centavos)) {
    return res.status(400).json({ erro: 'Preencha descrição, categoria e um valor maior que zero.' });
  }
  if (!buscarEvento(db, Number(req.params.id))) {
    return res.status(404).json({ erro: 'Evento não encontrado' });
  }
  const id = criarDespesa(db, Number(req.params.id), { descricao, categoria, valor_centavos });
  res.status(201).json({ id });
});

app.post('/api/despesas/:id/pagamentos', (req, res) => {
  const { data, metodo, valor_centavos } = req.body ?? {};
  if (!data || !metodo || !centavosValidos(valor_centavos)) {
    return res.status(400).json({ erro: 'Preencha data, método e um valor maior que zero.' });
  }
  try {
    const id = registrarPagamento(db, Number(req.params.id), { data, metodo, valor_centavos });
    res.status(201).json({ id });
  } catch {
    res.status(404).json({ erro: 'Despesa não encontrada' });
  }
});

const PORTA = 3001;
app.listen(PORTA, () => console.log(`API rodando em http://localhost:${PORTA}`));
