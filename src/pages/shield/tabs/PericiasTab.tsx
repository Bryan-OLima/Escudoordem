import type { Dispatch, SetStateAction } from 'react';
import { SKILLS } from '../../../data/shieldData';
import type { SkillAttrFilter } from '../types';

interface PericiasTabProps {
  skillAttr: SkillAttrFilter;
  setSkillAttr: (value: SkillAttrFilter) => void;
  trainedOnly: boolean;
  setTrainedOnly: Dispatch<SetStateAction<boolean>>;
  filteredSkills: typeof SKILLS;
}

export function PericiasTab({ skillAttr, setSkillAttr, trainedOnly, setTrainedOnly, filteredSkills }: PericiasTabProps) {
  return (
      <section className="space-y-4">
        <div className="grid-3-lg">
          <div className="shield-panel panel">
            <h3 className="shield-heading title-lg pb-1 mb-2-5">Tabela de Dificuldades</h3>
            <table className="shield-card data-table">
              <thead className="shield-subbar data-table-head">
                <tr>
                  <th className="cell-md">Tarefa</th>
                  <th className="cell-md font-mono">DT</th>
                  <th className="cell-md">Exemplo</th>
                </tr>
              </thead>
              <tbody className="data-table-body">
                <tr>
                  <td className="cell-md font-semibold">Fácil</td>
                  <td className="cell-md font-mono font-bold">5</td>
                  <td className="cell-md">Escutar conversa através da porta (Percepção)</td>
                </tr>
                <tr>
                  <td className="cell-md font-semibold">Média</td>
                  <td className="cell-md font-mono font-bold">10</td>
                  <td className="cell-md">Subir em barranco (Atletismo)</td>
                </tr>
                <tr>
                  <td className="cell-md font-semibold">Difícil</td>
                  <td className="cell-md font-mono font-bold">15</td>
                  <td className="cell-md">Montar acampamento improvisado (Sobrevivência)</td>
                </tr>
                <tr>
                  <td className="cell-md font-semibold">Muito Difícil</td>
                  <td className="cell-md font-mono font-bold">20</td>
                  <td className="cell-md">Estabilizar morrendo (Medicina) / Acalmar</td>
                </tr>
                <tr>
                  <td className="cell-md font-semibold">Formidável</td>
                  <td className="cell-md font-mono font-bold">25</td>
                  <td className="cell-md">Hackear servidor do Pentágono (Tecnologia)</td>
                </tr>
                <tr>
                  <td className="cell-md font-semibold">Heroica</td>
                  <td className="cell-md font-mono font-bold">30</td>
                  <td className="cell-md">Decifrar pergaminho em ritual ancestral (Ocultismo)</td>
                </tr>
                <tr>
                  <td className="cell-md font-semibold">Quase Impossível</td>
                  <td className="cell-md font-mono font-bold">35</td>
                  <td className="cell-md">Convencer inimigo a ajudar (Diplomacia)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="shield-panel panel">
            <h3 className="shield-heading title-lg pb-1 mb-2-5">Novas Tentativas</h3>
            <p className="body-text leading-relaxed">
              Em geral, você <strong>não pode</strong> tentar novamente um teste no qual tenha
              falhado. Por exemplo, se falhou em Tecnologia para hackear um computador, não tem
              mais o conhecimento necessário.
            </p>
            <p className="body-text mt-2 leading-relaxed">
              Porém, às vezes o mestre pode deixar tentar novamente gastando mais tempo, variando
              possibilidades ou sofrendo penalidades. Ex.: forçar uma porta com Atletismo aumenta a
              DT em <strong>+5</strong> a cada falha (15 → 20 → 25).
            </p>
          </div>

          <div className="shield-panel panel">
            <h3 className="shield-heading title-lg pb-1 mb-2-5">Ajuda</h3>
            <p className="body-text leading-relaxed">
              Os personagens trabalham juntos para realizar uma tarefa. Nesse caso, um personagem é
              o <strong>líder</strong> (geralmente o de maior bônus) e os outros são{' '}
              <strong>ajudantes</strong>.
            </p>
            <p className="body-text mt-2 leading-relaxed">
              Cada ajudante faz um teste (DT 10) da mesma perícia (ou outra que faça sentido). Cada
              ajudante que passar concede ao líder <strong>+1</strong>, com{' '}
              <strong>+1 adicional para cada 10 pontos</strong> acima da DT (20 = +2, 30 = +3...).
              Após os ajudantes, o líder faz o teste final com os bônus.
            </p>
          </div>
        </div>

        <div className="shield-panel panel-responsive">
          <div className="shield-heading heading-split gap-3 pb-2 mb-3">
            <h3 className="title-lg">As 28 Perícias</h3>
            <div className="flex flex-wrap gap-1-5 font-sans mb-1">
              {(['ALL', 'AGI', 'FOR', 'INT', 'PRE', 'VIG'] as SkillAttrFilter[]).map((attr) => (
                <button
                  key={attr}
                  type="button"
                  onClick={() => setSkillAttr(attr)}
                  className={`chip chip--12 chip--bold ${skillAttr === attr ? 'is-active' : ''}`}
                >
                  {attr === 'ALL' ? 'Todas' : attr}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setTrainedOnly((v) => !v)}
                className={`chip chip--12 chip--bold chip--crimson ${
                  trainedOnly ? 'is-active' : ''
                }`}
              >
                Só Treinadas
              </button>
            </div>
          </div>
          <div className="shield-card table-wrap">
            <table className="data-table">
              <thead className="shield-subbar data-table-head">
                <tr>
                  <th className="cell-tall">Perícia</th>
                  <th className="cell-tall-sm">Atrib.</th>
                  <th className="cell-tall-sm text-center">Trein.?</th>
                  <th className="cell-tall-sm text-center">Carga?</th>
                  <th className="cell-tall-sm text-center">Kit?</th>
                  <th className="cell-tall">Uso Rápido / DT</th>
                </tr>
              </thead>
              <tbody className="data-table-body">
                {filteredSkills.map((s) => (
                  <tr key={s.name} className="data-row">
                    <td className="cell-tall font-bold text-ink-950 whitespace-nowrap">
                      {s.name}
                    </td>
                    <td className="cell-tall-sm font-mono font-bold text-crimson">{s.attr}</td>
                    <td className="cell-tall-sm text-center font-bold">
                      {s.trained ? 'Sim' : '—'}
                    </td>
                    <td className="cell-tall-sm text-center">{s.load ? 'Sim' : '—'}</td>
                    <td className="cell-tall-sm text-center">{s.kit ? 'Sim' : '—'}</td>
                    <td className="cell-tall text-ink-800">{s.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
  );
}
