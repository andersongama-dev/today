import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { reais, dataCurta } from '../formato.js';

export default function Painel() {
  const [eventos, setEventos] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    api.listarEventos().then(setEventos).catch((e) => setErro(e.message));
  }, []);

  if (erro) return <p className="erro">{erro}</p>;
  if (!eventos) return <p className="carregando">Carregando…</p>;

  const totais = eventos.reduce(
    (acc, e) => ({
      despesas: acc.despesas + e.total_despesas,
      pago: acc.pago + e.total_pago,
      aPagar: acc.aPagar + e.a_pagar,
    }),
    { despesas: 0, pago: 0, aPagar: 0 }
  );

  return (
    <section>
      <h1>Resumo financeiro</h1>

      <div className="cartoes">
        <div className="cartao">
          <span>Despesas</span>
          <strong>{reais(totais.despesas)}</strong>
        </div>
        <div className="cartao">
          <span>Pago</span>
          <strong>{reais(totais.pago)}</strong>
        </div>
        <div className="cartao">
          <span>A pagar</span>
          <strong>{reais(totais.aPagar)}</strong>
        </div>
      </div>

      <table className="tabela">
        <thead>
          <tr>
            <th>Evento</th>
            <th>Data</th>
            <th className="num">Despesas</th>
            <th className="num">Pago</th>
            <th className="num">A pagar</th>
          </tr>
        </thead>
        <tbody>
          {eventos.map((e) => (
            <tr key={e.id}>
              <td>
                <a href={`#/eventos/${e.id}`}>{e.nome}</a>
                <small>{e.local}</small>
              </td>
              <td>{dataCurta(e.data)}</td>
              <td className="num">{reais(e.total_despesas)}</td>
              <td className="num">{reais(e.total_pago)}</td>
              <td className="num">{reais(e.a_pagar)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
