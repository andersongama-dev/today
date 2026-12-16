import { useCallback, useEffect, useState } from 'react';
import { api } from '../api.js';
import { reais, dataCurta, paraCentavos } from '../formato.js';

function status(d) {
  if (d.pago_centavos >= d.valor_centavos) return 'Pago';
  if (d.pago_centavos > 0) return 'Parcial';
  return 'Em aberto';
}

export default function Evento({ id }) {
  const [evento, setEvento] = useState(null);
  const [erro, setErro] = useState('');

  const carregar = useCallback(() => {
    api.buscarEvento(id).then(setEvento).catch((e) => setErro(e.message));
  }, [id]);

  useEffect(carregar, [carregar]);

  if (erro) return <p className="erro">{erro}</p>;
  if (!evento) return <p className="carregando">Carregando…</p>;

  const total = evento.despesas.reduce((soma, d) => soma + d.valor_centavos, 0);
  const pago = evento.despesas.reduce((soma, d) => soma + d.pago_centavos, 0);

  return (
    <section>
      <a href="#/" className="voltar">← Voltar ao resumo</a>
      <h1>{evento.nome}</h1>
      <p className="sub">
        {dataCurta(evento.data)} · {evento.local}
      </p>

      <table className="tabela">
        <thead>
          <tr>
            <th>Despesa</th>
            <th>Categoria</th>
            <th className="num">Valor</th>
            <th className="num">Pago</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {evento.despesas.map((d) => (
            <tr key={d.id}>
              <td>{d.descricao}</td>
              <td>{d.categoria}</td>
              <td className="num">{reais(d.valor_centavos)}</td>
              <td className="num">
                {reais(d.pago_centavos)}
                {d.parcelas > 1 && <small>{d.parcelas} parcelas</small>}
              </td>
              <td>
                <span className={`selo selo-${status(d).replace(' ', '-').toLowerCase()}`}>{status(d)}</span>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={2}>Total</td>
            <td className="num">{reais(total)}</td>
            <td className="num">{reais(pago)}</td>
            <td />
          </tr>
        </tfoot>
      </table>

      <div className="formularios">
        <NovaDespesa eventoId={evento.id} aoSalvar={carregar} />
        <NovoPagamento despesas={evento.despesas} aoSalvar={carregar} />
      </div>
    </section>
  );
}

function NovaDespesa({ eventoId, aoSalvar }) {
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState('');
  const [valor, setValor] = useState('');
  const [erro, setErro] = useState('');

  async function enviar(e) {
    e.preventDefault();
    setErro('');
    const valor_centavos = paraCentavos(valor);
    if (!valor_centavos) return setErro('Informe um valor válido.');
    try {
      await api.criarDespesa(eventoId, { descricao, categoria, valor_centavos });
      setDescricao('');
      setCategoria('');
      setValor('');
      aoSalvar();
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <form onSubmit={enviar} className="formulario">
      <h2>Nova despesa</h2>
      <label>
        Descrição
        <input value={descricao} onChange={(e) => setDescricao(e.target.value)} required />
      </label>
      <label>
        Categoria
        <input value={categoria} onChange={(e) => setCategoria(e.target.value)} required />
      </label>
      <label>
        Valor (R$)
        <input value={valor} onChange={(e) => setValor(e.target.value)} placeholder="1.500,00" required />
      </label>
      {erro && <p className="erro">{erro}</p>}
      <button type="submit">Adicionar despesa</button>
    </form>
  );
}

function NovoPagamento({ despesas, aoSalvar }) {
  const hoje = new Date().toISOString().slice(0, 10);
  const [despesaId, setDespesaId] = useState('');
  const [valor, setValor] = useState('');
  const [data, setData] = useState(hoje);
  const [metodo, setMetodo] = useState('Pix');
  const [erro, setErro] = useState('');

  async function enviar(e) {
    e.preventDefault();
    setErro('');
    const valor_centavos = paraCentavos(valor);
    if (!despesaId) return setErro('Escolha a despesa.');
    if (!valor_centavos) return setErro('Informe um valor válido.');
    try {
      await api.registrarPagamento(Number(despesaId), { data, metodo, valor_centavos });
      setValor('');
      aoSalvar();
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <form onSubmit={enviar} className="formulario">
      <h2>Registrar pagamento</h2>
      <label>
        Despesa
        <select value={despesaId} onChange={(e) => setDespesaId(e.target.value)} required>
          <option value="">Escolha…</option>
          {despesas.map((d) => (
            <option key={d.id} value={d.id}>
              {d.descricao}
            </option>
          ))}
        </select>
      </label>
      <label>
        Valor (R$)
        <input value={valor} onChange={(e) => setValor(e.target.value)} placeholder="750,00" required />
      </label>
      <label>
        Data
        <input type="date" value={data} onChange={(e) => setData(e.target.value)} required />
      </label>
      <label>
        Método
        <select value={metodo} onChange={(e) => setMetodo(e.target.value)}>
          <option>Pix</option>
          <option>Boleto</option>
          <option>Transferência</option>
          <option>Cartão</option>
        </select>
      </label>
      {erro && <p className="erro">{erro}</p>}
      <button type="submit">Registrar</button>
    </form>
  );
}
