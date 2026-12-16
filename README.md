# Teste técnico — TI do Grupo Today

Olá! Este teste tem duas partes:

1. **Corrigir um bug** numa plataforma que já existe (a Aurora Eventos, abaixo).
2. **Fazer uma landing page** de uma festa.

Calculamos de **4 a 6 horas** de trabalho no total. O prazo é o combinado na mensagem que você recebeu.

A avaliação é feita em cima do que você entregar: código, textos e a landing page publicada. Não tem apresentação. Você não precisa de conta no GitHub.

Os materiais da festa são só para este teste. Por favor, não compartilhe.

## Pode usar IA?

Pode, e esperamos que use: no dia a dia a gente trabalha com IA o tempo todo.

Mas a responsabilidade pelo código é sua, não da IA. Avaliamos duas coisas:

1. **Você entende o que foi feito.** Explique a causa e a correção com as suas palavras no `NOTAS.md`. Se a IA escreveu algo que você não sabe explicar, reescreva até saber.
2. **Você provou que funcionou.** "A IA disse que resolveu" não conta. Mostre o problema acontecendo antes e sumindo depois.

No arquivo `NOTAS.md` (crie nesta pasta, ao lado deste README), conte onde usou IA, o que ela errou ou sugeriu de errado e o que você decidiu por conta própria.

---

## Parte 1: o bug na Aurora Eventos

A Aurora Eventos é a plataforma que uma produtora de eventos usa para controlar as despesas de cada festa e os pagamentos de cada despesa.

- **Front:** React + Vite (`src/`)
- **API:** Node + Express (`server/`)
- **Banco:** SQLite. O arquivo é criado sozinho em `data/aurora.db` com dados de exemplo.

### Como rodar

Precisa do **Node 22.13 ou mais novo** (`node -v` para conferir).

```bash
npm install
npm run dev      # abre a API (porta 3001) e o site em http://localhost:5173
npm test         # roda os testes automatizados
npm run seed     # apaga o banco e recria com os dados de exemplo
```

### O chamado

A cliente abriu um chamado: **está no arquivo [`CHAMADO.md`](CHAMADO.md).** Leia como se fosse um chamado de verdade.

### O que entregar

Corrija direto no código desta pasta. No `NOTAS.md`, em português, explique:

- **Causa:** por que o problema acontecia.
- **Correção:** o que você mudou e por quê.
- **Como testou:** como você reproduziu o problema e como provou que ele sumiu.
- **Provas:** o valor que aparecia antes e o que aparece depois (print ou número), e a saída do `npm test` com o seu teste **falhando antes** da correção e **passando depois**.

Inclua um **teste automatizado** que falhava antes da correção e passa depois dela. Confira também que os outros eventos continuam certos.

Também vale uma resposta curta para a cliente, como você mandaria para ela. Coloque essa resposta no `NOTAS.md`.

---

## Parte 2: landing page da festa

O briefing está em [`lp/BRIEFING.md`](lp/BRIEFING.md) e o kit de marca do evento (logos, cores, fontes, fundos e fotos) está em [`marca/`](marca/).

- Faça a página dentro da pasta `lp/`, com a tecnologia que preferir (HTML/CSS/JS, React, Next, Astro…).
- Copie para dentro de `lp/` só os arquivos do kit que usar. A pasta `marca/` não deve ir para o ar.
- Publique num endereço público e grátis: Netlify, Cloudflare Pages, Vercel ou outro serviço que você conheça. O Netlify Drop é o mais simples: você arrasta a pasta para o navegador. Confira se o link vai continuar no ar depois da entrega (alguns serviços apagam o site se você não criar conta).
- No `NOTAS.md`, coloque o link publicado e conte o que você decidiu na página e por quê.

---

## Como entregar

1. Confira se esta pasta tem:
   - a **correção do bug** e o seu teste automatizado;
   - a **landing page** dentro de `lp/`;
   - o arquivo **`NOTAS.md`** com a explicação do bug, as provas, a resposta para a cliente, o link da landing page e como você usou IA.
2. Apague as pastas `node_modules` (na raiz e em `lp/`, se houver). Elas são enormes e a gente recria aqui. Também não mande arquivos `.env`, senhas ou chaves.
3. Compacte a pasta num **ZIP com o seu nome** (exemplo: `teste-maria-souza.zip`).
4. Mande o ZIP e o link da landing page em resposta à mensagem que você recebeu. Se o ZIP não passar pelo WhatsApp, mande um link do Google Drive.

Se travar em algo, entregue o que conseguiu e explique no `NOTAS.md` onde parou e o que tentaria em seguida. Isso conta a seu favor.
