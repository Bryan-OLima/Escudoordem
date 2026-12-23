import { PinButton } from '../../../components/PinButton';
import { AMMO_TABLE, ARMOR_MODS, ARMOR_TABLE, EQUIP_RULES, WEAPONS, WEAPON_MODS } from '../../../data/shieldData';
import type { WeaponFilter } from '../types';

interface EquipamentosTabProps {
  weaponFilter: WeaponFilter;
  setWeaponFilter: (value: WeaponFilter) => void;
  filteredWeapons: typeof WEAPONS;
}

export function EquipamentosTab({ weaponFilter, setWeaponFilter, filteredWeapons }: EquipamentosTabProps) {
  return (
      <section className="space-y-5">
        <div className="shield-panel panel-responsive">
          <h2 className="shield-heading title-xl pb-1 mb-3">Equipamentos &amp; Regras de Armas</h2>
          <div className="card-grid">
            {EQUIP_RULES.map((e) => (
              <div key={e.id} className="shield-card card">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="card-title">{e.name}</h4>
                  <PinButton id={e.id} />
                </div>
                <p className="card-text mt-1 leading-snug">{e.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="shield-panel panel-responsive">
          <div className="shield-heading heading-split gap-2 pb-1-5 mb-3">
            <h3 className="title-lg">Tabela 3.3: Armas</h3>
            <div className="flex flex-wrap gap-1 font-sans mb-1">
              {(['Todas', 'Simples', 'Tática', 'Pesada'] as WeaponFilter[]).map((wf) => (
                <button
                  key={wf}
                  type="button"
                  onClick={() => setWeaponFilter(wf)}
                  className={`chip chip--11 chip--bold chip--deep ${
                    weaponFilter === wf ? 'is-active' : ''
                  }`}
                >
                  {wf === 'Tática' ? 'Táticas' : wf === 'Pesada' ? 'Pesadas' : wf}
                </button>
              ))}
            </div>
          </div>
          <div className="shield-card table-wrap">
            <table className="data-table">
              <thead className="shield-subbar data-table-head">
                <tr>
                  <th className="cell">Arma</th>
                  <th className="cell-sm">Prof. / Emp.</th>
                  <th className="cell-sm text-center font-mono">Cat.</th>
                  <th className="cell-sm text-center font-mono">Dano</th>
                  <th className="cell-sm text-center font-mono">Crítico</th>
                  <th className="cell-sm text-center">Alcance</th>
                  <th className="cell-sm text-center font-mono">Tipo</th>
                  <th className="cell-sm text-center font-mono">Esp.</th>
                </tr>
              </thead>
              <tbody className="data-table-body">
                {filteredWeapons.map((w) => (
                  <tr key={w.id} className="data-row">
                    <td className="cell font-bold text-ink-950 whitespace-nowrap">{w.name}</td>
                    <td className="cell-sm text-11 text-ink-700 whitespace-nowrap">
                      {w.prof} • {w.emp}
                    </td>
                    <td className="cell-sm text-center font-mono font-bold">{w.cat}</td>
                    <td className="cell-sm text-center font-mono font-bold text-crimson">
                      {w.dmg}
                    </td>
                    <td className="cell-sm text-center font-mono">{w.crit}</td>
                    <td className="cell-sm text-center">{w.range}</td>
                    <td className="cell-sm text-center font-mono font-bold">{w.type}</td>
                    <td className="cell-sm text-center font-mono">{w.sp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-10 text-ink-700">
            Tipos: <strong>C</strong> Corte • <strong>I</strong> Impacto • <strong>P</strong>{' '}
            Perfuração • <strong>B</strong> Balístico. Ataque desarmado: 1d3 não letal (leve). Arma
            improvisada: -1d20 no ataque, 1d6 (uma mão).
          </p>
        </div>

        <div className="grid-2-lg">
          <div className="shield-panel panel">
            <h3 className="shield-heading title-lg pb-1 mb-3">Tabela 3.4: Munições</h3>
            <div className="shield-card table-wrap">
              <table className="data-table">
                <thead className="shield-subbar data-table-head">
                  <tr>
                    <th className="cell">Munição</th>
                    <th className="cell-sm text-center font-mono">Categoria</th>
                    <th className="cell-sm text-center font-mono">Espaços</th>
                  </tr>
                </thead>
                <tbody className="data-table-body">
                  {AMMO_TABLE.map(([name, cat, sp]) => (
                    <tr key={name} className="data-row">
                      <td className="cell font-bold">{name}</td>
                      <td className="cell-sm text-center font-mono">{cat}</td>
                      <td className="cell-sm text-center font-mono">{sp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="shield-panel panel">
            <h3 className="shield-heading title-lg pb-1 mb-3">Tabela 3.6: Proteções</h3>
            <div className="shield-card table-wrap">
              <table className="data-table">
                <thead className="shield-subbar data-table-head">
                  <tr>
                    <th className="cell">Proteção</th>
                    <th className="cell-sm text-center font-mono">Defesa</th>
                    <th className="cell-sm text-center font-mono">Categoria</th>
                    <th className="cell-sm text-center font-mono">Espaços</th>
                  </tr>
                </thead>
                <tbody className="data-table-body">
                  {ARMOR_TABLE.map(([name, def, cat, sp]) => (
                    <tr key={name} className="data-row">
                      <td className="cell font-bold">{name}</td>
                      <td className="cell-sm text-center font-mono font-bold text-emerald-800">
                        {def}
                      </td>
                      <td className="cell-sm text-center font-mono">{cat}</td>
                      <td className="cell-sm text-center font-mono">{sp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-10 text-ink-700">
              Escudos contam como proteção pesada para proficiência.
            </p>
          </div>
        </div>

        <div className="grid-2-lg">
          <div className="shield-panel panel">
            <h3 className="shield-heading title-lg pb-1 mb-3">Modificações para Armas</h3>
            <div className="shield-card table-wrap">
              <table className="data-table">
                <thead className="shield-subbar data-table-head">
                  <tr>
                    <th className="cell">Modificação</th>
                    <th className="cell-sm">Uso</th>
                    <th className="cell">Efeito</th>
                  </tr>
                </thead>
                <tbody className="data-table-body">
                  {WEAPON_MODS.map(([name, use, effect]) => (
                    <tr key={name} className="data-row">
                      <td className="cell font-bold whitespace-nowrap">{name}</td>
                      <td className="cell-sm text-10 text-ink-600 whitespace-nowrap">{use}</td>
                      <td className="cell">{effect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-10 text-ink-700">
              Cada modificação aumenta a categoria do item em +1.
            </p>
          </div>

          <div className="shield-panel panel">
            <h3 className="shield-heading title-lg pb-1 mb-3">Modificações para Proteções</h3>
            <div className="shield-card table-wrap">
              <table className="data-table">
                <thead className="shield-subbar data-table-head">
                  <tr>
                    <th className="cell">Modificação</th>
                    <th className="cell">Efeito</th>
                  </tr>
                </thead>
                <tbody className="data-table-body">
                  {ARMOR_MODS.map(([name, effect]) => (
                    <tr key={name} className="data-row">
                      <td className="cell font-bold whitespace-nowrap">{name}</td>
                      <td className="cell">{effect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-10 text-ink-700">
              Nota: As tabelas de <em>Equipamentos Gerais</em> e <em>Estatísticas de Objetos</em>{' '}
              ainda aguardam inclusão complementar.
            </p>
          </div>
        </div>
      </section>
  );
}
