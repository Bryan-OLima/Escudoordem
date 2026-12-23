import { PinButton } from '../../../components/PinButton';
import { ACTIONS, INTERLUDE_ACTIONS, MANEUVERS, SITUATIONS } from '../../../data/shieldData';

export function AcoesTab() {
  return (
      <section className="space-y-5">
        <div className="shield-panel panel-responsive">
          <h2 className="shield-heading title-xl pb-1 mb-4">Ações &amp; Situações Especiais</h2>
          <div className="card-grid">
            {ACTIONS.map((a) => (
              <div key={a.id} className="shield-card card">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="shield-subbar subbar-tag inline-block text-9 font-bold">
                      {a.type}
                    </span>
                    <h4 className="card-title mt-1">{a.name}</h4>
                  </div>
                  <PinButton id={a.id} />
                </div>
                <p className="card-text mt-1-5 leading-snug">{a.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="shield-panel panel-responsive">
          <h3 className="shield-heading title-lg pb-1 mb-3">Situações Especiais &amp; Ferimentos</h3>
          <div className="shield-card table-wrap mb-3">
            <table className="data-table">
              <thead className="shield-subbar data-table-head">
                <tr>
                  <th className="cell">Situação</th>
                  <th className="cell font-mono">Efeito</th>
                  <th className="cell">Observação</th>
                </tr>
              </thead>
              <tbody className="data-table-body">
                <tr className="data-row">
                  <td className="cell font-bold">Camuflagem Leve</td>
                  <td className="cell font-mono text-crimson font-bold">20% falha</td>
                  <td className="cell">1–2 no 1d10 (neblina, folhagem, penumbra).</td>
                </tr>
                <tr className="data-row">
                  <td className="cell font-bold">Camuflagem Total</td>
                  <td className="cell font-mono text-crimson font-bold">50% falha</td>
                  <td className="cell">1–5 no 1d10 (escuridão total, alvo cego).</td>
                </tr>
                <tr className="data-row">
                  <td className="cell font-bold">Cobertura</td>
                  <td className="cell font-mono text-emerald-800 font-bold">+5 Defesa</td>
                  <td className="cell">Linha de visão cruza obstáculo (parede, carro, árvore).</td>
                </tr>
                <tr className="data-row">
                  <td className="cell font-bold">Flanquear</td>
                  <td className="cell font-mono text-emerald-800 font-bold">+2 Ataque</td>
                  <td className="cell">Apenas corpo a corpo, em lados opostos ao alvo.</td>
                </tr>
                <tr className="data-row">
                  <td className="cell font-bold">Caído</td>
                  <td className="cell font-mono font-bold">-5 CaC / +5 Dist.</td>
                  <td className="cell">Levantar exige ação de movimento.</td>
                </tr>
                <tr className="data-row">
                  <td className="cell font-bold">Perda de Vida (v1.3)</td>
                  <td className="cell font-mono text-crimson font-bold">Ignora RD</td>
                  <td className="cell">Reduz PV diretamente sem ser afetada por RD.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="card-grid">
            {SITUATIONS.map((s) => (
              <div key={s.id} className="shield-card card">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="card-title-accent">{s.name}</h4>
                  <PinButton id={s.id} />
                </div>
                <p className="card-text mt-1 leading-snug">{s.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="shield-panel panel-responsive">
          <h3 className="shield-heading title-lg pb-1 mb-3">Manobras de Combate (Luta oposto)</h3>
          <div className="card-grid">
            {MANEUVERS.map((m) => (
              <div key={m.id} className="shield-card card">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="card-title">{m.name}</h4>
                  <PinButton id={m.id} />
                </div>
                <p className="card-text mt-1 leading-snug">{m.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="shield-panel panel-responsive">
          <div className="shield-heading flex flex-wrap items-center justify-between gap-2 pb-1 mb-3">
            <h3 className="title-lg">Interlúdio</h3>
            <span className="font-sans text-11 font-bold text-ink-800 mb-1">
              Cada personagem faz até 2 ações
            </span>
          </div>
          <div className="card-grid">
            {INTERLUDE_ACTIONS.map((i) => (
              <div key={i.id} className="shield-card card">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="card-title">{i.name}</h4>
                    <span className="text-10 font-bold text-crimson">{i.tag}</span>
                  </div>
                  <PinButton id={i.id} />
                </div>
                <p className="card-text mt-1 leading-snug">{i.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
