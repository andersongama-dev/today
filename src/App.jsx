import { useEffect, useState } from 'react';
import Painel from './pages/Painel.jsx';
import Evento from './pages/Evento.jsx';

// Roteamento simples por hash: #/ e #/eventos/:id
function lerRota() {
  const partes = window.location.hash.replace(/^#\/?/, '').split('/');
  if (partes[0] === 'eventos' && partes[1]) return { tela: 'evento', id: Number(partes[1]) };
  return { tela: 'painel' };
}

export default function App() {
  const [rota, setRota] = useState(lerRota);

  useEffect(() => {
    const aoMudar = () => setRota(lerRota());
    window.addEventListener('hashchange', aoMudar);
    return () => window.removeEventListener('hashchange', aoMudar);
  }, []);

  return (
    <div className="app">
      <header className="topo">
        <a href="#/" className="marca">Aurora Eventos</a>
        <span className="produtora">Produtora Aurora</span>
      </header>
      <main>{rota.tela === 'evento' ? <Evento id={rota.id} /> : <Painel />}</main>
    </div>
  );
}
