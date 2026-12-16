import { rmSync } from 'node:fs';
import { abrirBanco } from './db.js';
import { popular } from './dados-exemplo.js';

const CAMINHO = 'data/aurora.db';

rmSync(CAMINHO, { force: true });
const db = abrirBanco(CAMINHO);
popular(db);
console.log('Banco recriado com os dados de exemplo em', CAMINHO);
