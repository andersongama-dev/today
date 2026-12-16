import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const ESQUEMA = `
  CREATE TABLE IF NOT EXISTS eventos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    data TEXT NOT NULL,
    local TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS despesas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    evento_id INTEGER NOT NULL REFERENCES eventos(id),
    descricao TEXT NOT NULL,
    categoria TEXT NOT NULL,
    valor_centavos INTEGER NOT NULL CHECK (valor_centavos > 0)
  );

  CREATE TABLE IF NOT EXISTS pagamentos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    despesa_id INTEGER NOT NULL REFERENCES despesas(id),
    data TEXT NOT NULL,
    metodo TEXT NOT NULL,
    valor_centavos INTEGER NOT NULL CHECK (valor_centavos > 0)
  );
`;

// Abre (ou cria) o banco. Use ':memory:' nos testes.
export function abrirBanco(caminho = 'data/aurora.db') {
  if (caminho !== ':memory:') mkdirSync(dirname(caminho), { recursive: true });
  const db = new DatabaseSync(caminho);
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec(ESQUEMA);
  return db;
}
