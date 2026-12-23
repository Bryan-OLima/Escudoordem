import { Dices } from 'lucide-react';
import { INSANITY_TABLE, INSPIRATION_TABLE, NON_LETHAL_TABLE } from '../../../data/shieldData';
import { rollDie } from '../hooks/useDiceRoller';

interface SanidadeTabProps {
  insanityResult: string | null;
  setInsanityResult: (value: string | null) => void;
  inspirationResult: string | null;
  setInspirationResult: (value: string | null) => void;
  nonLethalResult: string | null;
  setNonLethalResult: (value: string | null) => void;
  recordRoll: (label: string, total: number, detail: string) => void;
}

export function SanidadeTab({
  insanityResult,
  setInsanityResult,
  inspirationResult,
  setInspirationResult,
  nonLethalResult,
  setNonLethalResult,
  recordRoll,
}: SanidadeTabProps) {
  return (
      <section className="space-y-5">
        <div className="shield-panel panel-responsive">
          <h2 className="shield-heading title-xl pb-1 mb-4">Sanidade — Insanidade &amp; Loucura</h2>
          <div className="grid-3-sm text-xs">
            <div className="shield-card card">
              <div className="shield-subbar subbar-tag-wide text-10 font-bold mb-1-5">
                Perturbado
              </div>
              <p className="leading-relaxed text-ink-900">
                Se estiver com menos da metade de sua Sanidade total, você está perturbado. Na
                primeira vez que isso acontece em uma cena, recebe um efeito de insanidade (Tabela
                5.1), que não possui consequências mecânicas, mas afeta sua interpretação.
              </p>
            </div>
            <div className="shield-card card">
              <div className="shield-subbar subbar-tag-wide text-10 font-bold mb-1-5">
                Enlouquecendo (v1.3)
              </div>
              <p className="leading-relaxed text-ink-900">
                Se for reduzido a Sanidade 0, adquire <em>enlouquecendo</em>. Se iniciar três
                turnos enlouquecendo na mesma cena (não necessariamente consecutivos), sucumbe à
                loucura e fica insano (torna-se um NPC sob controle do mestre). Encerrada com teste
                de <strong>Diplomacia (DT 20, +5 por vez acalmado na cena)</strong> ou qualquer
                efeito que cure pelo menos 1 de Sanidade.
              </p>
            </div>
            <div className="shield-card card">
              <div className="shield-subbar subbar-tag-wide text-10 font-bold mb-1-5">
                Perdas Permanentes
              </div>
              <p className="leading-relaxed text-ink-900">
                Quando você conjura um ritual, existe uma chance de perder Sanidade
                permanentemente. Além disso, quando você transcende, não ganha Sanidade por aquele
                NEX.
              </p>
            </div>
          </div>
        </div>

        <div className="shield-panel panel-responsive">
          <div className="shield-heading flex flex-wrap items-center justify-between gap-2 pb-1-5 mb-3">
            <h3 className="title-lg">Tabela 5.1: Efeitos de Insanidade (1d20)</h3>
            <button
              type="button"
              onClick={() => {
                const r = rollDie(20);
                const [, text] = INSANITY_TABLE[r - 1];
                setInsanityResult(`1d20 → ${r}: ${text}`);
                recordRoll('Efeito de Insanidade (1d20)', r, `${text.slice(0, 40)}...`);
              }}
              className="btn-dark font-sans mb-1 inline-flex items-center gap-1-5 px-3 py-1 transition"
            >
              <Dices className="icon-sm" />
              <span>Rolar 1d20</span>
            </button>
          </div>
          {insanityResult && <div className="shield-card roll-result">{insanityResult}</div>}
          <div className="shield-card table-wrap">
            <table className="data-table">
              <thead className="shield-subbar data-table-head">
                <tr>
                  <th className="cell w-14 font-mono">1d20</th>
                  <th className="cell">Efeito de Insanidade</th>
                </tr>
              </thead>
              <tbody className="data-table-body">
                {INSANITY_TABLE.map(([n, text]) => (
                  <tr key={n} className="data-row-fade">
                    <td className="cell font-mono font-bold text-crimson">{n}</td>
                    <td className="cell text-ink-900">{text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid-2-lg">
          <div className="shield-panel panel-responsive">
            <div className="shield-heading flex flex-wrap items-center justify-between gap-2 pb-1-5 mb-3">
              <h3 className="title-lg">Inspiração Resoluta (1d10)</h3>
              <button
                type="button"
                onClick={() => {
                  const r = rollDie(10);
                  const entry = INSPIRATION_TABLE.find((x) => r >= x.min && r <= x.max)!;
                  setInspirationResult(`1d10 → ${r} (${entry.name}): ${entry.text}`);
                  recordRoll('Inspiração Resoluta (1d10)', r, entry.name);
                }}
                className="btn-dark font-sans mb-1 inline-flex items-center gap-1-5 px-3 py-1 transition"
              >
                <Dices className="icon-sm" />
                <span>Rolar 1d10</span>
              </button>
            </div>
            <p className="card-text mb-3">
              Quando um personagem morre, seu jogador pode rolar 1d10 no início de cada rodada até
              o final da cena e fornecer o bônus para outro personagem à escolha.
            </p>
            {inspirationResult && (
              <div className="shield-card roll-result">{inspirationResult}</div>
            )}
            <div className="space-y-2">
              {INSPIRATION_TABLE.map((i) => (
                <div key={i.range} className="shield-card card-md">
                  <div className="flex items-center gap-2">
                    <span className="shield-subbar subbar-tag font-mono text-10 font-bold">
                      {i.range}
                    </span>
                    <h4 className="card-title">{i.name}</h4>
                  </div>
                  <p className="card-text mt-1">{i.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="shield-panel panel-responsive">
            <div className="shield-heading flex flex-wrap items-center justify-between gap-2 pb-1-5 mb-3">
              <h3 className="title-lg">Loucura Não Letal (1d6)</h3>
              <button
                type="button"
                onClick={() => {
                  const r = rollDie(6);
                  const entry = NON_LETHAL_TABLE[r - 1];
                  setNonLethalResult(`1d6 → ${r} (${entry.name}): ${entry.text}`);
                  recordRoll('Loucura Não Letal (1d6)', r, entry.name);
                }}
                className="btn-dark font-sans mb-1 inline-flex items-center gap-1-5 px-3 py-1 transition"
              >
                <Dices className="icon-sm" />
                <span>Rolar 1d6</span>
              </button>
            </div>
            <p className="card-text mb-3">
              O personagem insano continua sob controle do jogador com um efeito severo e
              irreversível. Role 1d6 para determinar:
            </p>
            {nonLethalResult && <div className="shield-card roll-result">{nonLethalResult}</div>}
            <div className="space-y-2">
              {NON_LETHAL_TABLE.map((n) => (
                <div key={n.roll} className="shield-card card-md">
                  <div className="flex items-center gap-2">
                    <span className="shield-subbar subbar-tag font-mono text-10 font-bold">
                      {n.roll}
                    </span>
                    <h4 className="card-title">{n.name}</h4>
                  </div>
                  <p className="card-text mt-1">{n.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
  );
}
