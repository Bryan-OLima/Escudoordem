import { MESA_LIMITS } from '../../../firebase/mesaRepository';
import type { SaveState } from '../../../contexts/MesaContext';
import type { useConfirmDialog } from '../../../hooks/useConfirmDialog';
import type { TabId } from '../types';

interface OverviewTabProps {
  switchTab: (tab: TabId) => void;
  askConfirm: ReturnType<typeof useConfirmDialog>['askConfirm'];
  gmNotes: string;
  handleNotesChange: (value: string) => void;
  notesSavedVisible: boolean;
  saveState: SaveState;
}

export function OverviewTab({
  switchTab,
  askConfirm,
  gmNotes,
  handleNotesChange,
  notesSavedVisible,
  saveState,
}: OverviewTabProps) {
  return (
      <section className="space-y-5">
        <div className="shield-grid">
          {/* PAINEL 1: AÇÕES */}
          <div className="shield-panel panel-compact flex flex-col">
            <div className="shield-heading flex items-end justify-between pb-1 mb-3">
              <h2 className="title-xl">Ações</h2>
              <button type="button" onClick={() => switchTab('acoes')} className="goto-btn">
                Ver tudo →
              </button>
            </div>
            <div className="space-y-2 text-11 leading-snug text-ink-900 flex-1">
              <div className="shield-card card-sm">
                <div className="shield-subbar subbar-tag text-10 font-bold mb-1">No seu Turno</div>
                <p>
                  <strong>1 Padrão</strong> + <strong>1 Movimento</strong> (ou 2 Mov.).
                </p>
                <p className="mt-0-5">
                  <strong>Livre:</strong> falar curto, largar item, jogar-se no chão, soltar alvo
                  agarrado.
                </p>
              </div>
              <div className="shield-card card-sm">
                <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                  Padrão / Completa
                </div>
                <p>
                  <strong>Padrão:</strong> Agredir, Conjurar Ritual, Fintar, Manobra, Preparar,
                  Usar Item.
                </p>
                <p className="mt-1">
                  <strong>Completa:</strong> Corrida, Golpe de Misericórdia, Investida, Estabilizar
                  (Medicina DT 20).
                </p>
              </div>
              <div className="shield-card card-sm">
                <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                  Especiais de Defesa (1/rod.)
                </div>
                <p>
                  <strong>Bloqueio (Fortitude):</strong> soma bônus de Fortitude à RD contra ataque
                  corpo a corpo.
                </p>
                <p className="mt-0-5">
                  <strong>Contra-Ataque (Luta):</strong> se o inimigo errar, ataca ele como reação.
                </p>
                <p className="mt-0-5">
                  <strong>Esquiva (Reflexos):</strong> soma bônus de Reflexos à Defesa.
                </p>
              </div>
            </div>
          </div>

          {/* PAINEL 2: SITUAÇÕES & INTERLÚDIO */}
          <div className="shield-panel panel-compact flex flex-col">
            <div className="shield-heading flex items-end justify-between pb-1 mb-3">
              <h2 className="title-xl">Situações</h2>
              <button type="button" onClick={() => switchTab('acoes')} className="goto-btn">
                Detalhes →
              </button>
            </div>
            <div className="space-y-2 text-11 leading-snug text-ink-900 flex-1">
              <div className="shield-card card-sm">
                <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                  Situações Especiais
                </div>
                <p>
                  <strong>Camuflagem Leve:</strong> 20% falha. <strong>Total:</strong> 50% falha.
                </p>
                <p className="mt-0-5">
                  <strong>Cobertura:</strong> +5 na Defesa (se linha de visão cruzar obstáculo).
                </p>
                <p className="mt-0-5">
                  <strong>Flanquear:</strong> +2 em ataques corpo a corpo (lados opostos).
                </p>
              </div>
              <div className="shield-card card-sm">
                <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                  Ferimentos &amp; Morte
                </div>
                <p>
                  <strong>Machucado:</strong> menos da metade dos PV totais.
                </p>
                <p className="mt-0-5">
                  <strong>Morrendo (0 PV):</strong> inconsciente; 3 turnos morrendo na cena = morte.
                  Medicina DT 20 estabiliza.
                </p>
                <p className="mt-0-5">
                  <strong>Perda de Vida (v1.3):</strong> ignora RD.
                </p>
              </div>
              <div className="shield-card card-sm">
                <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                  Interlúdio (até 2 ações)
                </div>
                <p>
                  Alimentar-se • Dormir (1x) • Exercitar-se • Ler • Manutenção • Relaxar (1x) •
                  Revisar Caso.
                </p>
              </div>
            </div>
          </div>

          {/* PAINEL 3: EQUIPAMENTOS */}
          <div className="shield-panel panel-compact flex flex-col">
            <div className="shield-heading flex items-end justify-between pb-1 mb-3">
              <h2 className="title-xl">Equipamentos</h2>
              <button type="button" onClick={() => switchTab('equipamentos')} className="goto-btn">
                Ver regras →
              </button>
            </div>
            <div className="space-y-2 text-11 leading-snug text-ink-900 flex-1">
              <div className="shield-card card-sm">
                <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                  Proficiência em Armas
                </div>
                <p>
                  <strong>Simples:</strong> todos usam.
                </p>
                <p>
                  <strong>Táticas / Pesadas:</strong> exigem proficiência.
                </p>
                <p>
                  <strong>Não proficiente:</strong> sofre{' '}
                  <span className="font-mono font-bold text-crimson">-2d20</span> nos ataques.
                </p>
              </div>
              <div className="shield-card card-sm">
                <div className="shield-subbar subbar-tag text-10 font-bold mb-1">Empunhadura</div>
                <p>
                  <strong>Leve:</strong> 1 mão (pode usar Acuidade/Ágil).
                </p>
                <p>
                  <strong>Uma Mão:</strong> 1 mão livre.
                </p>
                <p>
                  <strong>Duas Mãos:</strong> exige ambas (empunhar = mov.).
                </p>
              </div>
              <div className="shield-card card-sm">
                <div className="shield-subbar subbar-tag text-10 font-bold mb-1">Regras Rápidas</div>
                <p>
                  <strong>Ágeis:</strong> permitem usar AGI no lugar de FOR em Luta.
                </p>
                <p className="mt-0-5">
                  <strong>Automáticas:</strong> podem disparar rajadas (-1d20 no ataque, +1 dado do
                  mesmo tipo).
                </p>
              </div>
            </div>
          </div>

          {/* PAINEL 4: CONDIÇÕES & DTs */}
          <div className="shield-panel panel-compact flex flex-col">
            <div className="shield-heading flex items-end justify-between pb-1 mb-3">
              <h2 className="title-xl">Condições</h2>
              <button type="button" onClick={() => switchTab('condicoes')} className="goto-btn">
                Todas →
              </button>
            </div>
            <div className="space-y-2 text-11 leading-snug text-ink-900 flex-1">
              <div className="shield-card card-sm">
                <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                  Tabela de Dificuldades
                </div>
                <div className="grid grid-cols-2 gap-x-2 gap-y-0-5 font-mono text-10">
                  <span>
                    Fácil: <strong>5</strong>
                  </span>
                  <span>
                    Média: <strong>10</strong>
                  </span>
                  <span>
                    Difícil: <strong>15</strong>
                  </span>
                  <span>
                    Muito Dif.: <strong>20</strong>
                  </span>
                  <span>
                    Formidável: <strong>25</strong>
                  </span>
                  <span>
                    Heroica: <strong>30</strong>
                  </span>
                </div>
                <p className="mt-0-5 font-mono text-10">
                  Quase Impossível: <strong>35</strong>
                </p>
              </div>
              <div className="shield-card card-sm">
                <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                  Ajuda &amp; Novas Tentativas
                </div>
                <p>
                  <strong>Ajuda:</strong> cada ajudante testa (DT 10): sucesso dá{' '}
                  <strong>+1</strong> (+1 extra a cada 10 acima).
                </p>
                <p className="mt-0-5">
                  <strong>Novas Tentativas:</strong> em geral não permitido após falha, salvo
                  situações variadas.
                </p>
              </div>
              <div className="shield-card card-sm">
                <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                  Condições Críticas (v1.3)
                </div>
                <p>
                  <strong>Desprevenido:</strong> -5 Def, -1d20 Refl.
                </p>
                <p>
                  <strong>Sangrando:</strong> Vig DT 20 ou 1d6; Med DT 20 estabiliza.
                </p>
                <p>
                  <strong>Enlouquecendo:</strong> 3 turnos = insano (Dipl. DT 20).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Second Row: Sanidade & Loucura (linha inteira tambem no desktop) */}
        <div className="shield-panel panel">
          <div className="shield-heading flex items-end justify-between pb-1 mb-3">
            <h2 className="title-lg">Sanidade &amp; Loucura (Escudo 2)</h2>
            <button type="button" onClick={() => switchTab('sanidade')} className="goto-btn">
              Abrir tabelas 1d20 / 1d10 / 1d6 →
            </button>
          </div>
          <div className="grid-3-sm text-xs">
            <div className="shield-card card-md">
              <p className="font-bold text-crimson">Perturbado (&lt;50% SAN)</p>
              <p className="mt-1 text-11 text-ink-800">
                1ª vez na cena: recebe um efeito de insanidade (Tabela 5.1 — 1d20) sem penalidade
                mecânica direta.
              </p>
            </div>
            <div className="shield-card card-md">
              <p className="font-bold text-ink-950">Inspiração Resoluta</p>
              <p className="mt-1 text-11 text-ink-800">
                Quando um personagem morre, o jogador rola <strong>1d10</strong> por rodada para
                conceder bônus a outro agente.
              </p>
            </div>
            <div className="shield-card card-md">
              <p className="font-bold text-ink-950">Loucura Não Letal</p>
              <p className="mt-1 text-11 text-ink-800">
                Agente insano continua jogando por um tempo com um efeito severo e irreversível (
                <strong>1d6</strong>).
              </p>
            </div>
          </div>
        </div>

        {/* Third Row: Anotacoes do Mestre (linha inteira abaixo) */}
        <div className="shield-panel panel flex flex-col">
          <div className="divider-bottom flex items-center justify-between pb-1 mb-2">
            <h2 className="title-hand">Anotações do Mestre</h2>
            <span
              className={`font-mono text-10 font-bold text-emerald-700 transition ${
                notesSavedVisible ? '' : 'opacity-0'
              }`}
            >
              Salvo
            </span>
          </div>
          <textarea
            rows={5}
            value={gmNotes}
            onChange={(e) => handleNotesChange(e.target.value)}
            placeholder="Anote nomes de NPCs, pistas, DTs improvisadas..."
            className="notes-input"
            maxLength={MESA_LIMITS.notesMax}
          />
          <div className="mt-1-5 flex items-center justify-between text-10 text-ink-600">
            <span>
              {saveState === 'saving'
                ? 'Salvando na sua conta...'
                : saveState === 'error'
                  ? 'Não foi possível salvar. Tentaremos de novo.'
                  : 'Salvo automaticamente na sua conta'}
            </span>
            <button
              type="button"
              onClick={() => {
                if (gmNotes.trim()) askConfirm('CLEAR_NOTES', () => handleNotesChange(''));
              }}
              className="hover-crimson font-bold"
            >
              Limpar
            </button>
          </div>
        </div>
      </section>
  );
}
