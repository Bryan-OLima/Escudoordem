export interface ActionEntry {
  id: string;
  type: string;
  name: string;
  text: string;
}

export interface SimpleRuleEntry {
  id: string;
  name: string;
  text: string;
}

export interface WeaponEntry {
  id: string;
  name: string;
  prof: 'Simples' | 'Tática' | 'Pesada';
  emp: string;
  cat: string;
  dmg: string;
  crit: string;
  range: string;
  type: string;
  sp: string;
}

export interface ConditionEntry {
  id: string;
  name: string;
  type: string;
  v13?: boolean;
  text: string;
}

export interface InterludeEntry {
  id: string;
  name: string;
  tag: string;
  text: string;
}

export interface InspirationEntry {
  range: string;
  min: number;
  max: number;
  name: string;
  text: string;
}

export interface NonLethalEntry {
  roll: number;
  name: string;
  text: string;
}

export interface SkillEntry {
  name: string;
  attr: 'AGI' | 'FOR' | 'INT' | 'PRE' | 'VIG';
  trained: boolean;
  load: boolean;
  kit: boolean;
  use: string;
}

export interface SearchItem {
  id: string;
  category: string;
  title: string;
  badge: string;
  text: string;
}

export interface Combatant {
  id: string;
  name: string;
  init: number;
  hp: number;
  hpMax: number;
  pe: number;
  peMax: number;
  san: number;
  sanMax: number;
  conditions: string[];
}

export interface RollRecord {
  label: string;
  total: number;
  detail: string;
}

export interface MesaPayload {
  version?: string;
  updatedAt?: string;
  notes?: string;
  combatants?: Combatant[];
  turnIndex?: number;
  round?: number;
  pinnedIds?: string[];
  rollHistory?: RollRecord[];
}

export const ACTIONS: ActionEntry[] = [
  { id: 'ac-agredir', type: 'Ação Padrão', name: 'Agredir', text: 'Ataque corpo a corpo (Luta) ou à distância (Pontaria) contra um alvo dentro do alcance.' },
  { id: 'ac-conjurar', type: 'Ação Padrão', name: 'Conjurar um Ritual', text: 'Requer teste de Ocultismo (DT 20 + PE gastos) para o Custo do Paranormal. Falha perde Sanidade = PE gastos.' },
  { id: 'ac-fintar', type: 'Ação Padrão', name: 'Fintar', text: 'Enganação oposto à Iniciativa do alvo. Se vencer, alvo fica desprevenido contra seu próximo ataque até o fim da próxima rodada.' },
  { id: 'ac-preparar', type: 'Ação Padrão', name: 'Preparar', text: 'Define uma ação (padrão ou mov.) e um gatilho. Executa como reação antes do próximo turno.' },
  { id: 'ac-levantar', type: 'Ação de Movimento', name: 'Levantar-se', text: 'Levantar do chão (ou de uma cama, cadeira...) exige uma ação de movimento.' },
  { id: 'ac-manipular', type: 'Ação de Movimento', name: 'Manipular Item', text: 'Pegar um objeto na mochila, abrir/fechar porta, ativar chave ou recarregar arma (quando indicado).' },
  { id: 'ac-mirar', type: 'Ação de Movimento', name: 'Mirar', text: 'Você mira em um alvo que possa ver. Ao fazer isso, anula a penalidade de -1d20 em Pontaria contra alvo engajado em combate corpo a corpo.' },
  { id: 'ac-movimentar', type: 'Ação de Movimento', name: 'Movimentar-se', text: 'Percorre uma distância igual ao seu deslocamento (tipicamente 9m). Outros tipos como nadar ou escalar também usam essa ação.' },
  { id: 'ac-sacar', type: 'Ação de Movimento', name: 'Sacar ou Guardar Item', text: 'Sacar ou guardar um item exige uma ação de movimento (alguns efeitos permitem como ação livre).' },
  { id: 'ac-corrida', type: 'Ação Completa', name: 'Corrida', text: 'Você corre mais rápido: faça um teste de Atletismo para avançar além do deslocamento normal.' },
  { id: 'ac-misericordia', type: 'Ação Completa', name: 'Golpe de Misericórdia', text: 'Ataque corpo a corpo letal em um alvo adjacente e indefeso. Sempre é um acerto crítico automático.' },
  { id: 'ac-investida', type: 'Ação Completa', name: 'Investida', text: 'Avança até o dobro do deslocamento em linha reta e faz ataque corpo a corpo com +1d20, sofrendo -5 na Defesa até o próximo turno.' },
  { id: 'ac-jogar', type: 'Ação Livre', name: 'Jogar-se no Chão', text: 'Ação livre. Recebe benefícios e penalidades de caído, mas normalmente não sofre dano ao se jogar.' },
  { id: 'ac-largar', type: 'Ação Livre', name: 'Largar um Item', text: 'Deixar cair um item que está segurando é livre (arremessar para acertar alguém é ação padrão).' },
  { id: 'ac-bloqueio', type: 'Reação Especial', name: 'Bloqueio (Fortitude)', text: 'Se treinado em Fortitude, 1x por rodada contra ataque corpo a corpo, soma seu bônus de Fortitude à sua RD.' },
  { id: 'ac-contra', type: 'Reação Especial', name: 'Contra-Ataque (Luta)', text: 'Se treinado em Luta, 1x por rodada quando for alvo de ataque corpo a corpo e o atacante errar, pode fazer um ataque corpo a corpo contra ele.' },
  { id: 'ac-esquiva', type: 'Reação Especial', name: 'Esquiva (Reflexos)', text: 'Se treinado em Reflexos, 1x por rodada soma seu bônus de Reflexos na sua Defesa contra um ataque.' },
];

export const SITUATIONS: SimpleRuleEntry[] = [
  { id: 'sit-camuflagem', name: 'Camuflagem (Leve / Total)', text: 'Leve (escuridão, neblina, folhagem): 20% chance de falha (1-2 no d10). Total (escuridão total, cego): 50% chance de falha (1-5 no d10).' },
  { id: 'sit-cobertura', name: 'Cobertura', text: 'Quando algo bloqueia o ataque (parede, carro, árvore). Cobertura fornece +5 na Defesa. Trace uma linha do canto do atacante ao alvo para verificar.' },
  { id: 'sit-flanquear', name: 'Flanquear', text: 'Quando você e um aliado estão em lados opostos de um oponente em corpo a corpo. Ambos recebem +2 em testes de ataque contra o alvo flanqueado (não vale à distância).' },
  { id: 'sit-atravessar', name: 'Atravessar Espaço Ocupado', text: 'Pode atravessar espaço de aliado ou inimigo de tamanho menor/maior com Acrobacia ou manobra atropelar. Espaço ocupado por inimigo conta como terreno difícil.' },
  { id: 'sit-machucado', name: 'Machucado', text: 'Estado quando você está com menos da metade dos seus PV totais. Usado como gatilho para várias habilidades e efeitos.' },
  { id: 'sit-morrendo', name: 'Morrendo (0 PV)', text: 'Cai inconsciente e morrendo. Se iniciar três turnos morrendo na mesma cena (não seguidos), morre. Aliado estabiliza com ação completa + Medicina DT 20.' },
  { id: 'sit-perdapv', name: 'Perda de Vida (v1.3)', text: 'Reduz os PV do alvo, mas NÃO é afetada por resistência a dano (RD).' },
];

export const EQUIP_RULES: SimpleRuleEntry[] = [
  { id: 'eq-prof', name: 'Proficiência em Armas', text: 'Armas Simples: fáceis de usar, todos sabem. Armas Táticas: espadas, rifles etc., exigem proficiência. Armas Pesadas: lança-chamas, metralhadoras. Sem proficiência: -2d20 nos ataques.' },
  { id: 'eq-tipo', name: 'Tipos de Armas', text: 'Corpo a Corpo (soma Força no dano), À Distância (arremesso soma Força; disparo e armas de fogo não somam Força no dano).' },
  { id: 'eq-emp', name: 'Empunhadura', text: 'Leve (1 mão, usada em manobras/Acuidade), Uma Mão (deixa a outra mão livre), Duas Mãos (exige ambas; empunhá-la é ação de movimento).' },
  { id: 'eq-ageis', name: 'Habilidade: Armas Ágeis', text: 'Facas, floretes, machadinhas etc.: permitem aplicar Agilidade em vez de Força em testes de ataque e dano corpo a corpo.' },
  { id: 'eq-auto', name: 'Habilidade: Armas Automáticas', text: 'Submetralhadoras e metralhadoras podem disparar rajadas: -1d20 no teste de ataque, mas causam +1 dado de dano do mesmo tipo.' },
];

export const WEAPONS: WeaponEntry[] = [
  { id: 'w-faca', name: 'Faca', prof: 'Simples', emp: 'Leve', cat: '0', dmg: '1d4', crit: '19', range: 'Curto', type: 'C', sp: '1' },
  { id: 'w-martelo', name: 'Martelo', prof: 'Simples', emp: 'Leve', cat: '0', dmg: '1d6', crit: 'x2', range: '—', type: 'I', sp: '1' },
  { id: 'w-bastao', name: 'Bastão', prof: 'Simples', emp: '1 Mão', cat: '0', dmg: '1d6/1d8', crit: 'x2', range: '—', type: 'I', sp: '1' },
  { id: 'w-machete', name: 'Machete', prof: 'Simples', emp: '1 Mão', cat: '0', dmg: '1d6', crit: '19', range: '—', type: 'C', sp: '1' },
  { id: 'w-lanca', name: 'Lança', prof: 'Simples', emp: '1 Mão', cat: '0', dmg: '1d6', crit: 'x2', range: 'Curto', type: 'P', sp: '1' },
  { id: 'w-cajado', name: 'Cajado', prof: 'Simples', emp: '2 Mãos', cat: '0', dmg: '1d6/1d6', crit: 'x2', range: '—', type: 'I', sp: '2' },
  { id: 'w-arco', name: 'Arco', prof: 'Simples', emp: '2 Mãos', cat: '0', dmg: '1d6', crit: 'x3', range: 'Médio', type: 'P', sp: '2' },
  { id: 'w-besta', name: 'Besta', prof: 'Simples', emp: '2 Mãos', cat: '0', dmg: '1d8', crit: '19', range: 'Médio', type: 'P', sp: '2' },
  { id: 'w-pistola', name: 'Pistola', prof: 'Simples', emp: 'Leve', cat: 'I', dmg: '1d12', crit: '18', range: 'Curto', type: 'B', sp: '1' },
  { id: 'w-revolver', name: 'Revólver', prof: 'Simples', emp: 'Leve', cat: 'I', dmg: '2d6', crit: '19/x3', range: 'Curto', type: 'B', sp: '1' },
  { id: 'w-fuzil-caca', name: 'Fuzil de Caça', prof: 'Simples', emp: '2 Mãos', cat: 'I', dmg: '2d8', crit: '19/x3', range: 'Médio', type: 'B', sp: '2' },
  { id: 'w-machadinha', name: 'Machadinha', prof: 'Tática', emp: 'Leve', cat: '0', dmg: '1d6', crit: 'x3', range: 'Curto', type: 'C', sp: '1' },
  { id: 'w-nunchaku', name: 'Nunchaku', prof: 'Tática', emp: 'Leve', cat: '0', dmg: '1d8', crit: 'x2', range: '—', type: 'I', sp: '1' },
  { id: 'w-corrente', name: 'Corrente', prof: 'Tática', emp: '1 Mão', cat: '0', dmg: '1d8', crit: 'x2', range: '—', type: 'I', sp: '1' },
  { id: 'w-espada', name: 'Espada', prof: 'Tática', emp: '1 Mão', cat: 'I', dmg: '1d8/1d10', crit: '19', range: '—', type: 'C', sp: '1' },
  { id: 'w-florete', name: 'Florete', prof: 'Tática', emp: '1 Mão', cat: 'I', dmg: '1d6', crit: '18', range: '—', type: 'C', sp: '1' },
  { id: 'w-machado', name: 'Machado', prof: 'Tática', emp: '1 Mão', cat: 'I', dmg: '1d8', crit: 'x3', range: '—', type: 'C', sp: '1' },
  { id: 'w-maca', name: 'Maça', prof: 'Tática', emp: '1 Mão', cat: 'I', dmg: '2d4', crit: 'x2', range: '—', type: 'I', sp: '1' },
  { id: 'w-acha', name: 'Acha', prof: 'Tática', emp: '2 Mãos', cat: 'I', dmg: '1d12', crit: 'x3', range: '—', type: 'C', sp: '2' },
  { id: 'w-gadanho', name: 'Gadanho', prof: 'Tática', emp: '2 Mãos', cat: 'I', dmg: '2d4', crit: 'x4', range: '—', type: 'C', sp: '2' },
  { id: 'w-katana', name: 'Katana', prof: 'Tática', emp: '2 Mãos', cat: 'I', dmg: '1d10', crit: '19', range: '—', type: 'C', sp: '2' },
  { id: 'w-marreta', name: 'Marreta', prof: 'Tática', emp: '2 Mãos', cat: 'I', dmg: '3d4', crit: 'x2', range: '—', type: 'I', sp: '2' },
  { id: 'w-montante', name: 'Montante', prof: 'Tática', emp: '2 Mãos', cat: 'I', dmg: '2d6', crit: '19', range: '—', type: 'C', sp: '2' },
  { id: 'w-motosserra', name: 'Motosserra', prof: 'Tática', emp: '2 Mãos', cat: 'I', dmg: '3d6', crit: 'x2', range: '—', type: 'C', sp: '2' },
  { id: 'w-arco-comp', name: 'Arco Composto', prof: 'Tática', emp: '2 Mãos', cat: 'I', dmg: '1d10', crit: 'x3', range: 'Médio', type: 'P', sp: '2' },
  { id: 'w-balestra', name: 'Balestra', prof: 'Tática', emp: '2 Mãos', cat: 'I', dmg: '1d12', crit: '19', range: 'Médio', type: 'P', sp: '2' },
  { id: 'w-subm', name: 'Submetralhadora', prof: 'Tática', emp: '1 Mão', cat: 'I', dmg: '2d6', crit: '19/x3', range: 'Curto', type: 'B', sp: '1' },
  { id: 'w-espingarda', name: 'Espingarda', prof: 'Tática', emp: '2 Mãos', cat: 'I', dmg: '4d6', crit: 'x3', range: 'Curto', type: 'B', sp: '2' },
  { id: 'w-fuzil-assalto', name: 'Fuzil de Assalto', prof: 'Tática', emp: '2 Mãos', cat: 'II', dmg: '2d10', crit: '19/x3', range: 'Médio', type: 'B', sp: '2' },
  { id: 'w-fuzil-prec', name: 'Fuzil de Precisão', prof: 'Tática', emp: '2 Mãos', cat: 'III', dmg: '2d10', crit: '19/x3', range: 'Longo', type: 'B', sp: '2' },
  { id: 'w-bazuca', name: 'Bazuca', prof: 'Pesada', emp: '2 Mãos', cat: 'III', dmg: '10d8', crit: 'x2', range: 'Médio', type: 'I', sp: '2' },
  { id: 'w-lanca-chamas', name: 'Lança-chamas', prof: 'Pesada', emp: '2 Mãos', cat: 'III', dmg: '6d6', crit: 'x2', range: 'Curto', type: 'Fogo', sp: '2' },
  { id: 'w-metralhadora', name: 'Metralhadora', prof: 'Pesada', emp: '2 Mãos', cat: 'II', dmg: '2d12', crit: '19/x3', range: 'Médio', type: 'B', sp: '2' },
];

export const AMMO_TABLE: [string, string, string][] = [
  ['Balas curtas', '0', '1'],
  ['Balas longas', 'I', '1'],
  ['Cartuchos', 'I', '1'],
  ['Combustível', 'I', '1'],
  ['Flechas', '0', '1'],
  ['Foguete', 'I', '1'],
];

export const ARMOR_TABLE: [string, string, string, string][] = [
  ['Proteção Leve', '+5', 'I', '2'],
  ['Proteção Pesada', '+10', 'II', '5'],
  ['Escudo', '+2', '0', '2'],
];

export const WEAPON_MODS: [string, string, string][] = [
  ['Perigosa', 'Corpo a corpo', '+2 na margem de ameaça.'],
  ['Tática', 'Corpo a corpo / Fogo', 'Pode sacar a arma como ação livre.'],
  ['Alongada', 'Arma de fogo', '+2 em testes de ataque.'],
  ['Calibre Grosso', 'Arma de fogo', 'Aumenta o dano em +1 dado do mesmo tipo.'],
  ['Compensador', 'Arma de fogo', 'Anula a penalidade por rajadas.'],
  ['Ferrolho Automático', 'Arma de fogo', 'A arma se torna automática (pode dar rajada).'],
  ['Mira Laser', 'Arma de fogo', '+2 na margem de ameaça.'],
  ['Mira Telescópica', 'Arma de fogo', 'Aumenta o alcance da arma e de Ataque Furtivo.'],
];

export const ARMOR_MODS: [string, string][] = [
  ['Reforçada', 'Aumenta a Defesa em +2 e o espaço ocupado em +1 (incompatível com Discreta).'],
];

export const MANEUVERS: SimpleRuleEntry[] = [
  { id: 'man-agarrar', name: 'Agarrar', text: 'Alvo fica desprevenido, imóvel e -2 em ataques. Você fica com 1 mão ocupada e move metade do deslocamento. Escapar exige ação padrão + manobra oposta.' },
  { id: 'man-derrubar', name: 'Derrubar', text: 'Derruba o alvo (condição caído).' },
  { id: 'man-desarmar', name: 'Desarmar', text: 'Derruba item que o alvo segura (vencer por 5+ arremessa mais forte).' },
  { id: 'man-empurrar', name: 'Empurrar', text: 'Empurra 1,5m (+1,5m por 5 pontos de diferença). Precipício permite Reflexos DT 20.' },
  { id: 'man-quebrar', name: 'Quebrar / Separar', text: 'Ataca um item que o alvo segura para danificá-lo.' },
  { id: 'man-atropelar', name: 'Atropelar', text: 'Avança e derruba o alvo (ação padrão, ou livre em investida).' },
];

export const CONDITIONS: ConditionEntry[] = [
  { id: 'cond-abalado', name: 'Abalado', type: 'Mental', text: 'Sofre -1d20 em testes. Se ficar abalado novamente, fica apavorado.' },
  { id: 'cond-agarrado', name: 'Agarrado', type: 'Movimento', text: 'Desprevenido e imóvel, -2 em ataques, só armas leves. Ataques contra ele têm 50% chance de acertar o outro ser.' },
  { id: 'cond-alquebrado', name: 'Alquebrado', type: 'Mental', text: 'Custo em PE de habilidades e rituais aumenta em +1.' },
  { id: 'cond-apavorado', name: 'Apavorado', type: 'Medo', text: 'Sofre -2d20 em testes de perícia e deve fugir da fonte do medo da maneira mais eficiente possível.' },
  { id: 'cond-atordoado', name: 'Atordoado', type: 'Mental', text: 'Fica desprevenido e não pode fazer ações.' },
  { id: 'cond-caido', name: 'Caído', type: 'Movimento', text: '-5 na Defesa contra corpo a corpo; +5 na Defesa contra distância. Levantar = ação de movimento.' },
  { id: 'cond-cego', name: 'Cego', type: 'Sentidos', text: 'Desprevenido e lento, sem Percepção para observar, -2d20 em AGI/FOR. Alvos têm camuflagem total (50%).' },
  { id: 'cond-confuso', name: 'Confuso', type: 'Mental', text: 'Comporta-se aleatoriamente no início do turno (role 1d6 conforme livro).' },
  { id: 'cond-debilitado', name: 'Debilitado', type: 'Fadiga', text: '-2d20 em testes de Agilidade, Força e Vigor. Se ficar debilitado de novo, fica inconsciente.' },
  { id: 'cond-desprevenido', name: 'Desprevenido', type: 'Combate', text: '-5 na Defesa e -1d20 em Reflexos.' },
  { id: 'cond-enjoado', name: 'Enjoado', type: 'Fadiga', text: 'Só pode realizar uma ação padrão ou de movimento (não ambas) por rodada.' },
  { id: 'cond-enlouquecendo', name: 'Enlouquecendo', type: 'Mental', v13: true, text: 'v1.3: 3 turnos enlouquecendo na cena = insano (NPC). Encerra com Diplomacia DT 20 (+5 por vez acalmado na cena) ou cura de 1+ SAN.' },
  { id: 'cond-esmorecido', name: 'Esmorecido', type: 'Mental', text: 'Sofre -2d20 em testes de Intelecto e Presença.' },
  { id: 'cond-exausto', name: 'Exausto', type: 'Fadiga', text: 'Debilitado, lento e vulnerável. De novo = inconsciente.' },
  { id: 'cond-fascinado', name: 'Fascinado', type: 'Mental', text: '-2d20 em Percepção e só pode observar aquilo que o fascinou.' },
  { id: 'cond-fatigado', name: 'Fatigado', type: 'Fadiga', text: 'Fraco e vulnerável. De novo = exausto.' },
  { id: 'cond-fraco', name: 'Fraco', type: 'Fadiga', text: '-1d20 em Agilidade, Força e Vigor. De novo = debilitado.' },
  { id: 'cond-frustrado', name: 'Frustrado', type: 'Mental', text: '-1d20 em Intelecto e Presença. De novo = esmorecido.' },
  { id: 'cond-imovel', name: 'Imóvel', type: 'Movimento', text: 'Todas as formas de deslocamento reduzidas a 0m.' },
  { id: 'cond-inconsciente', name: 'Inconsciente', type: 'Paralisia', text: 'Indefeso e não pode fazer ações nem reações. Acordar = ação padrão.' },
  { id: 'cond-indefeso', name: 'Indefeso', type: 'Combate', text: 'Desprevenido, -10 na Defesa, falha em Reflexos, alvo de golpe de misericórdia.' },
  { id: 'cond-lento', name: 'Lento', type: 'Movimento', text: 'Deslocamento pela metade; não pode correr ou investir.' },
  { id: 'cond-morrendo', name: 'Morrendo', type: 'Combate', text: '0 PV, inconsciente. 3 turnos morrendo na cena = morte. Medicina DT 20 estabiliza.' },
  { id: 'cond-ofuscado', name: 'Ofuscado', type: 'Sentidos', text: 'Sofre -1d20 em testes de ataque e de Percepção.' },
  { id: 'cond-paralisado', name: 'Paralisado', type: 'Paralisia', text: 'Imóvel e indefeso; só ações puramente mentais.' },
  { id: 'cond-pasmo', name: 'Pasmo', type: 'Mental', text: 'Não pode fazer ações.' },
  { id: 'cond-perturbado', name: 'Perturbado', type: 'Mental', v13: true, text: 'v1.3: Na 1ª vez que ocorre na cena, recebe um efeito de insanidade (Tabela 5.1).' },
  { id: 'cond-petrificado', name: 'Petrificado', type: 'Paralisia', text: 'Inconsciente e recebe resistência a dano 10.' },
  { id: 'cond-sangrando', name: 'Sangrando', type: 'Combate', v13: true, text: 'v1.3: Vig DT 20 no início do turno ou perde 1d6 PV. Ação completa + Medicina DT 20 estabiliza.' },
  { id: 'cond-surdo', name: 'Surdo', type: 'Sentidos', text: 'Sem Percepção para ouvir, -2d20 em Iniciativa. Condição ruim para conjurar rituais.' },
  { id: 'cond-surpreendido', name: 'Surpreendido', type: 'Combate', text: 'Não ciente dos inimigos: desprevenido e não pode fazer ações.' },
  { id: 'cond-vulneravel', name: 'Vulnerável', type: 'Combate', text: 'Sofre -2 na Defesa.' },
];

export const INTERLUDE_ACTIONS: InterludeEntry[] = [
  { id: 'int-alimentar', name: 'Alimentar-se', tag: '1x por interlúdio', text: 'Prato Favorito (+2 SAN ao Relaxar), Nutritivo (+1 nível PV ao Dormir), Energético (+1 nível PE ao Dormir) ou Rápido (+5 em Revisar Caso).' },
  { id: 'int-dormir', name: 'Dormir', tag: '1x por interlúdio', text: 'Recupera PV e PE = limite de PE/rodada × condição: Precário (0,5x), Normal (1x), Confortável (2x), Luxuoso (3x).' },
  { id: 'int-relaxar', name: 'Relaxar', tag: '1x por interlúdio', text: 'Como Dormir, mas recupera SAN. +1 SAN extra para cada agente que relaxar junto.' },
  { id: 'int-exercitar', name: 'Exercitar-se', tag: 'Até VIG', text: '+1d6 em um teste de AGI, FOR ou VIG (1 bônus por teste).' },
  { id: 'int-ler', name: 'Ler', tag: 'Até INT', text: '+1d6 em um teste de INT ou PRE até o fim da missão (1 bônus por teste).' },
  { id: 'int-manutencao', name: 'Manutenção', tag: 'Item', text: 'Conserta item quebrado, restaurando os PV dele ao máximo.' },
  { id: 'int-revisar', name: 'Revisar Caso', tag: 'Repetível', text: 'Escolha uma cena e uma perícia: se passar, recebe pista complementar que deixou passar.' },
];

export const INSANITY_TABLE: [number, string][] = [
  [1, 'Você busca dor. Seja sentir dor ou causar dor.'],
  [2, 'Quando você olha o rosto de uma pessoa, vê sua imagem distorcida, com pedaços de animais ou monstros mesclados à face dela.'],
  [3, 'Todas as vozes ficam deturpadas, como se fossem faladas por um monstro.'],
  [4, 'Você fica escutando uma voz na sua cabeça, que repete constantemente que você está mentindo.'],
  [5, 'O seu sangue parece estar quente, como se quisesse sair de dentro do seu corpo.'],
  [6, 'Você vê rostos humanos e monstruosos nas sombras, sempre encarando você.'],
  [7, 'Uma fome constante domina seu corpo, como se você não pudesse ser saciado.'],
  [8, 'Um gosto permanente de ferro domina seu paladar, como se sua boca estivesse tomada por sangue.'],
  [9, 'A luz incomoda seus olhos a ponto de você precisar escondê-los o tempo todo. É como se seus olhos queimassem.'],
  [10, 'Falar é praticamente impossível. É como se algo externo estivesse controlando o que você fala.'],
  [11, 'Seus olhos coçam violentamente, e só parece que vão parar quando forem arrancados de sua cabeça.'],
  [12, 'Sua memória começa a falhar, lentamente. Qualquer evento ocorrido há mais de uma hora começa a ficar nebuloso.'],
  [13, 'As emoções começam a se tornar confusas. Algo feliz desperta raiva e algo dolorido desperta felicidade.'],
  [14, 'Você sente a necessidade constante de descrever todas as ações da maneira mais grotesca possível.'],
  [15, 'Existem vermes dentro de seu corpo, correndo por suas veias e órgãos. Você tem certeza disso. Você sente debaixo da sua pele.'],
  [16, 'Você acha que está sob efeito constante de um ritual que o deixa mais poderoso.'],
  [17, 'Suas mãos estão furadas e as coisas caem de seus bolsos.'],
  [18, 'Você acredita puramente que tudo é fruto da sorte, deixando suas decisões para o acaso.'],
  [19, 'As coisas estão fervendo, mas você gosta da dor.'],
  [20, 'Apenas o fim das coisas deve ser celebrado. E você precisa dar fim.'],
];

export const INSPIRATION_TABLE: InspirationEntry[] = [
  { range: '1–2', min: 1, max: 2, name: 'Chamas da Vingança', text: 'Até o final da cena, o personagem escolhido recebe +5 em testes de ataque contra o ser que causou a sua morte.' },
  { range: '3–4', min: 3, max: 4, name: 'Força do Ódio', text: 'O personagem escolhido recebe +2 em Força até o final da cena e, no seu próximo turno, pode realizar uma ação padrão adicional.' },
  { range: '5–6', min: 5, max: 6, name: 'Mente em Luto', text: 'O personagem escolhido recebe resistência mental 10 até o final da cena.' },
  { range: '7–8', min: 7, max: 8, name: 'Resoluto', text: 'O personagem escolhido recupera 4d8+4 PV e 2d6 PE.' },
  { range: '9–10', min: 9, max: 10, name: 'Loucura Selvagem', text: 'Qualquer efeito de paralisia que estivesse afetando o personagem escolhido se encerra automaticamente e, no seu próximo turno, ele pode realizar uma ação padrão adicional.' },
];

export const NON_LETHAL_TABLE: NonLethalEntry[] = [
  { roll: 1, name: 'A Culpa É Toda Sua', text: 'Passa a odiar um membro do grupo. No início de cada cena, role um dado qualquer: em ímpar, deve atacar o alvo do seu ódio até matá-lo ou ser morto (só ataca outros se estiverem mais perto).' },
  { roll: 2, name: 'Euforia Catatônica', text: 'Seu limite de PE por turno dobra, mas você não pode recuperar PE de nenhuma forma e perde 1d10 PE no início de cada cena. Ao chegar a 0 PE, entra em catatonia irreversível (atordoado permanente).' },
  { roll: 3, name: 'Alucinações', text: 'No início de cada cena, faz Vontade (DT 20 +5 por teste já realizado). Se falhar, gasta o 1º turno interagindo com a alucinação. Falha por 5+ = catatonia irreversível.' },
  { roll: 4, name: 'Fúria Homicida', text: 'Recebe +2 em ataques e dano corpo a corpo. No início de cada cena, Vontade (DT 20 +5 por teste já realizado); se falhar, ataca qualquer ser visível, mesmo aliados, sem fugir ou se render.' },
  { roll: 5, name: 'Amnésia Paranormal', text: 'Perde toda a memória e todos os poderes de classe. Para cada proficiência e perícia, role um dado qualquer: em ímpar, perde a proficiência ou perícia.' },
  { roll: 6, name: 'Descontrole Mortal', text: 'No início de cada cena (ou rodada em cena de ação/investigação), role um dado qualquer: em ímpar, gasta seu turno inteiro usando seus ataques ou habilidades de maior dano em si mesmo.' },
];

export const SKILLS: SkillEntry[] = [
  { name: 'Acrobacia', attr: 'AGI', trained: false, load: true, kit: false, use: 'Amortecer queda, equilibrar (DT 10/15/20), escapar de amarras.' },
  { name: 'Adestramento', attr: 'PRE', trained: true, load: false, kit: false, use: 'Acalmar ou manejar animais.' },
  { name: 'Artes', attr: 'PRE', trained: true, load: false, kit: false, use: 'Expressão artística e avaliação cultural.' },
  { name: 'Atletismo', attr: 'FOR', trained: false, load: true, kit: false, use: 'Escalar, saltar, nadar, corrida e forçar portas.' },
  { name: 'Atualidades', attr: 'INT', trained: false, load: false, kit: false, use: 'Notícias recentes, política e cultura contemporânea.' },
  { name: 'Ciências', attr: 'INT', trained: true, load: false, kit: false, use: 'Física, química, biologia e perícia laboratorial.' },
  { name: 'Crime', attr: 'AGI', trained: true, load: true, kit: true, use: 'Arrombar fechaduras, furto, desativar alarmes.' },
  { name: 'Diplomacia', attr: 'PRE', trained: false, load: false, kit: false, use: 'Persuadir, negociar e acalmar enlouquecendo (DT 20 +5/vez).' },
  { name: 'Enganação', attr: 'PRE', trained: false, load: false, kit: true, use: 'Mentir, disfarce e fintar (oposto à Iniciativa).' },
  { name: 'Fortitude', attr: 'VIG', trained: false, load: false, kit: false, use: 'Resistência física, venenos, fome e reação Bloqueio.' },
  { name: 'Furtividade', attr: 'AGI', trained: false, load: true, kit: false, use: 'Esconder-se ou mover-se em silêncio.' },
  { name: 'Iniciativa', attr: 'AGI', trained: false, load: false, kit: false, use: 'Ordem dos turnos e resistência a Fintar.' },
  { name: 'Intimidação', attr: 'PRE', trained: false, load: false, kit: false, use: 'Coagir e assustar.' },
  { name: 'Intuição', attr: 'PRE', trained: false, load: false, kit: false, use: 'Perceber mentiras e intenções ocultas.' },
  { name: 'Investigação', attr: 'INT', trained: false, load: false, kit: false, use: 'Vasculhar cenas e encontrar pistas.' },
  { name: 'Luta', attr: 'FOR', trained: false, load: false, kit: false, use: 'Ataque corpo a corpo, manobras e Contra-Ataque.' },
  { name: 'Medicina', attr: 'INT', trained: false, load: false, kit: true, use: 'Estabilizar morrendo/sangrando (DT 20) e tratar ferimentos.' },
  { name: 'Ocultismo', attr: 'INT', trained: true, load: false, kit: false, use: 'Custo do Paranormal (DT 20 + PE), rituais e criaturas.' },
  { name: 'Percepção', attr: 'PRE', trained: false, load: false, kit: false, use: 'Notar detalhes, emboscadas e pistas visuais.' },
  { name: 'Pilotagem', attr: 'AGI', trained: true, load: false, kit: false, use: 'Conduzir veículos em manobras difíceis.' },
  { name: 'Pontaria', attr: 'AGI', trained: false, load: false, kit: false, use: 'Ataques à distância e armas de fogo.' },
  { name: 'Profissão', attr: 'INT', trained: true, load: false, kit: false, use: 'Conhecimentos específicos de ocupação/ofício.' },
  { name: 'Reflexos', attr: 'AGI', trained: false, load: true, kit: false, use: 'Desviar de áreas e reação especial Esquiva.' },
  { name: 'Religião', attr: 'PRE', trained: true, load: false, kit: false, use: 'Ritos, símbolos religiosos e consolo espiritual.' },
  { name: 'Sobrevivência', attr: 'INT', trained: false, load: false, kit: false, use: 'Orientação, rastrear, acampar (DT 15).' },
  { name: 'Tática', attr: 'INT', trained: true, load: false, kit: false, use: 'Analisar terreno e pontos fracos.' },
  { name: 'Tecnologia', attr: 'INT', trained: true, load: false, kit: true, use: 'Hackear sistemas e eletrônicos (Pentágono DT 25).' },
  { name: 'Vontade', attr: 'PRE', trained: false, load: false, kit: false, use: 'Resistência mental, medo e testes de loucura não letal.' },
];

export const TRACKER_CONDITIONS: string[] = [
  'Abalado',
  'Agarrado',
  'Apavorado',
  'Caído',
  'Desprevenido',
  'Enlouquecendo',
  'Morrendo',
  'Perturbado',
  'Sangrando',
  'Vulnerável',
];

export const DEFAULT_COMBATANTS: Combatant[] = [
  { id: 'demo-1', name: 'Agente (Exemplo)', init: 18, hp: 32, hpMax: 32, pe: 8, peMax: 8, san: 16, sanMax: 16, conditions: [] },
  { id: 'demo-2', name: 'Zumbi de Sangue (Exemplo)', init: 12, hp: 45, hpMax: 45, pe: 0, peMax: 0, san: 0, sanMax: 0, conditions: [] },
];

export const SEARCH_INDEX: SearchItem[] = [
  ...ACTIONS.map((a) => ({ id: a.id, category: 'Ação', title: a.name, badge: a.type, text: a.text })),
  ...SITUATIONS.map((s) => ({ id: s.id, category: 'Situação', title: s.name, badge: 'Regra Especial', text: s.text })),
  ...MANEUVERS.map((m) => ({ id: m.id, category: 'Ação', title: `Manobra: ${m.name}`, badge: 'Luta oposto', text: m.text })),
  ...EQUIP_RULES.map((e) => ({ id: e.id, category: 'Equipamento', title: e.name, badge: 'Armas', text: e.text })),
  ...WEAPONS.map((w) => ({
    id: w.id,
    category: 'Equipamento',
    title: `Arma: ${w.name}`,
    badge: `${w.prof} • Cat. ${w.cat}`,
    text: `Dano ${w.dmg}, Crítico ${w.crit}, Alcance ${w.range}, Tipo ${w.type}, ${w.emp}, ${w.sp} espaço(s).`,
  })),
  ...AMMO_TABLE.map(([n, c, sp]) => ({ id: `ammo-${n}`, category: 'Equipamento', title: `Munição: ${n}`, badge: `Cat. ${c}`, text: `Ocupa ${sp} espaço(s).` })),
  ...ARMOR_TABLE.map(([n, d, c, sp]) => ({ id: `arm-${n}`, category: 'Equipamento', title: n, badge: `Def ${d} • Cat. ${c}`, text: `Fornece ${d} na Defesa e ocupa ${sp} espaços.` })),
  ...WEAPON_MODS.map(([n, u, e]) => ({ id: `wm-${n}`, category: 'Equipamento', title: `Modificação: ${n}`, badge: u, text: e })),
  ...CONDITIONS.map((c) => ({ id: c.id, category: 'Condição', title: c.name, badge: c.v13 ? `${c.type} • v1.3` : c.type, text: c.text })),
  ...INTERLUDE_ACTIONS.map((a) => ({ id: a.id, category: 'Interlúdio', title: a.name, badge: a.tag, text: a.text })),
  ...INSANITY_TABLE.map(([n, t]) => ({ id: `ins-${n}`, category: 'Sanidade', title: `Insanidade #${n} (1d20)`, badge: 'Tabela 5.1', text: t })),
  ...INSPIRATION_TABLE.map((i) => ({ id: `insp-${i.range}`, category: 'Sanidade', title: `Inspiração Resoluta: ${i.name}`, badge: `1d10: ${i.range}`, text: i.text })),
  ...NON_LETHAL_TABLE.map((n) => ({ id: `nl-${n.roll}`, category: 'Sanidade', title: `Loucura Não Letal: ${n.name}`, badge: `1d6: ${n.roll}`, text: n.text })),
  ...SKILLS.map((s) => ({ id: `sk-${s.name}`, category: 'Perícia', title: s.name, badge: `${s.attr}${s.trained ? ' • Treinada' : ''}`, text: s.use })),
  { id: 'dt-tab', category: 'DT', title: 'Tabela de Dificuldades (DT 5 a 35)', badge: 'Escudo 1', text: 'Fácil 5, Média 10, Difícil 15, Muito Difícil 20, Formidável 25, Heroica 30, Quase Impossível 35.' },
  { id: 'dt-ajuda', category: 'DT', title: 'Ajuda', badge: 'Escudo 1', text: 'Cada ajudante testa DT 10: sucesso dá +1 ao líder (+1 extra a cada 10 pontos acima de 10).' },
  { id: 'dt-tentativas', category: 'DT', title: 'Novas Tentativas', badge: 'Escudo 1', text: 'Em geral não é permitido tentar novamente após falhar, salvo situações variadas ou penalidade (+5 DT em portas).' },
];
