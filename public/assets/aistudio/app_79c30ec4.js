    // =========================================================================
    // DADOS COMPLETOS — ESCUDO 1 + ESCUDO 2 (SANIDADE) + ORDEM PARANORMAL v1.3
    // =========================================================================
    const ACTIONS = [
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
      { id: 'ac-esquiva', type: 'Reação Especial', name: 'Esquiva (Reflexos)', text: 'Se treinado em Reflexos, 1x por rodada soma seu bônus de Reflexos na sua Defesa contra um ataque.' }
    ];

    const SITUATIONS = [
      { id: 'sit-camuflagem', name: 'Camuflagem (Leve / Total)', text: 'Leve (escuridão, neblina, folhagem): 20% chance de falha (1-2 no d10). Total (escuridão total, cego): 50% chance de falha (1-5 no d10).' },
      { id: 'sit-cobertura', name: 'Cobertura', text: 'Quando algo bloqueia o ataque (parede, carro, árvore). Cobertura fornece +5 na Defesa. Trace uma linha do canto do atacante ao alvo para verificar.' },
      { id: 'sit-flanquear', name: 'Flanquear', text: 'Quando você e um aliado estão em lados opostos de um oponente em corpo a corpo. Ambos recebem +2 em testes de ataque contra o alvo flanqueado (não vale à distância).' },
      { id: 'sit-atravessar', name: 'Atravessar Espaço Ocupado', text: 'Pode atravessar espaço de aliado ou inimigo de tamanho menor/maior com Acrobacia ou manobra atropelar. Espaço ocupado por inimigo conta como terreno difícil.' },
      { id: 'sit-machucado', name: 'Machucado', text: 'Estado quando você está com menos da metade dos seus PV totais. Usado como gatilho para várias habilidades e efeitos.' },
      { id: 'sit-morrendo', name: 'Morrendo (0 PV)', text: 'Cai inconsciente e morrendo. Se iniciar três turnos morrendo na mesma cena (não seguidos), morre. Aliado estabiliza com ação completa + Medicina DT 20.' },
      { id: 'sit-perdapv', name: 'Perda de Vida (v1.3)', text: 'Reduz os PV do alvo, mas NÃO é afetada por resistência a dano (RD).' }
    ];

    const EQUIP_RULES = [
      { id: 'eq-prof', name: 'Proficiência em Armas', text: 'Armas Simples: fáceis de usar, todos sabem. Armas Táticas: espadas, rifles etc., exigem proficiência. Armas Pesadas: lança-chamas, metralhadoras. Sem proficiência: -2d20 nos ataques.' },
      { id: 'eq-tipo', name: 'Tipos de Armas', text: 'Corpo a Corpo (soma Força no dano), À Distância (arremesso soma Força; disparo e armas de fogo não somam Força no dano).' },
      { id: 'eq-emp', name: 'Empunhadura', text: 'Leve (1 mão, usada em manobras/Acuidade), Uma Mão (deixa a outra mão livre), Duas Mãos (exige ambas; empunhá-la é ação de movimento).' },
      { id: 'eq-ageis', name: 'Habilidade: Armas Ágeis', text: 'Facas, floretes, machadinhas etc.: permitem aplicar Agilidade em vez de Força em testes de ataque e dano corpo a corpo.' },
      { id: 'eq-auto', name: 'Habilidade: Armas Automáticas', text: 'Submetralhadoras e metralhadoras podem disparar rajadas: -1d20 no teste de ataque, mas causam +1 dado de dano do mesmo tipo.' }
    ];

    const WEAPONS = [
      { id:'w-faca', name:'Faca', prof:'Simples', emp:'Leve', cat:'0', dmg:'1d4', crit:'19', range:'Curto', type:'C', sp:'1' },
      { id:'w-martelo', name:'Martelo', prof:'Simples', emp:'Leve', cat:'0', dmg:'1d6', crit:'x2', range:'—', type:'I', sp:'1' },
      { id:'w-bastao', name:'Bastão', prof:'Simples', emp:'1 Mão', cat:'0', dmg:'1d6/1d8', crit:'x2', range:'—', type:'I', sp:'1' },
      { id:'w-machete', name:'Machete', prof:'Simples', emp:'1 Mão', cat:'0', dmg:'1d6', crit:'19', range:'—', type:'C', sp:'1' },
      { id:'w-lanca', name:'Lança', prof:'Simples', emp:'1 Mão', cat:'0', dmg:'1d6', crit:'x2', range:'Curto', type:'P', sp:'1' },
      { id:'w-cajado', name:'Cajado', prof:'Simples', emp:'2 Mãos', cat:'0', dmg:'1d6/1d6', crit:'x2', range:'—', type:'I', sp:'2' },
      { id:'w-arco', name:'Arco', prof:'Simples', emp:'2 Mãos', cat:'0', dmg:'1d6', crit:'x3', range:'Médio', type:'P', sp:'2' },
      { id:'w-besta', name:'Besta', prof:'Simples', emp:'2 Mãos', cat:'0', dmg:'1d8', crit:'19', range:'Médio', type:'P', sp:'2' },
      { id:'w-pistola', name:'Pistola', prof:'Simples', emp:'Leve', cat:'I', dmg:'1d12', crit:'18', range:'Curto', type:'B', sp:'1' },
      { id:'w-revolver', name:'Revólver', prof:'Simples', emp:'Leve', cat:'I', dmg:'2d6', crit:'19/x3', range:'Curto', type:'B', sp:'1' },
      { id:'w-fuzil-caca', name:'Fuzil de Caça', prof:'Simples', emp:'2 Mãos', cat:'I', dmg:'2d8', crit:'19/x3', range:'Médio', type:'B', sp:'2' },
      { id:'w-machadinha', name:'Machadinha', prof:'Tática', emp:'Leve', cat:'0', dmg:'1d6', crit:'x3', range:'Curto', type:'C', sp:'1' },
      { id:'w-nunchaku', name:'Nunchaku', prof:'Tática', emp:'Leve', cat:'0', dmg:'1d8', crit:'x2', range:'—', type:'I', sp:'1' },
      { id:'w-corrente', name:'Corrente', prof:'Tática', emp:'1 Mão', cat:'0', dmg:'1d8', crit:'x2', range:'—', type:'I', sp:'1' },
      { id:'w-espada', name:'Espada', prof:'Tática', emp:'1 Mão', cat:'I', dmg:'1d8/1d10', crit:'19', range:'—', type:'C', sp:'1' },
      { id:'w-florete', name:'Florete', prof:'Tática', emp:'1 Mão', cat:'I', dmg:'1d6', crit:'18', range:'—', type:'C', sp:'1' },
      { id:'w-machado', name:'Machado', prof:'Tática', emp:'1 Mão', cat:'I', dmg:'1d8', crit:'x3', range:'—', type:'C', sp:'1' },
      { id:'w-maca', name:'Maça', prof:'Tática', emp:'1 Mão', cat:'I', dmg:'2d4', crit:'x2', range:'—', type:'I', sp:'1' },
      { id:'w-acha', name:'Acha', prof:'Tática', emp:'2 Mãos', cat:'I', dmg:'1d12', crit:'x3', range:'—', type:'C', sp:'2' },
      { id:'w-gadanho', name:'Gadanho', prof:'Tática', emp:'2 Mãos', cat:'I', dmg:'2d4', crit:'x4', range:'—', type:'C', sp:'2' },
      { id:'w-katana', name:'Katana', prof:'Tática', emp:'2 Mãos', cat:'I', dmg:'1d10', crit:'19', range:'—', type:'C', sp:'2' },
      { id:'w-marreta', name:'Marreta', prof:'Tática', emp:'2 Mãos', cat:'I', dmg:'3d4', crit:'x2', range:'—', type:'I', sp:'2' },
      { id:'w-montante', name:'Montante', prof:'Tática', emp:'2 Mãos', cat:'I', dmg:'2d6', crit:'19', range:'—', type:'C', sp:'2' },
      { id:'w-motosserra', name:'Motosserra', prof:'Tática', emp:'2 Mãos', cat:'I', dmg:'3d6', crit:'x2', range:'—', type:'C', sp:'2' },
      { id:'w-arco-comp', name:'Arco Composto', prof:'Tática', emp:'2 Mãos', cat:'I', dmg:'1d10', crit:'x3', range:'Médio', type:'P', sp:'2' },
      { id:'w-balestra', name:'Balestra', prof:'Tática', emp:'2 Mãos', cat:'I', dmg:'1d12', crit:'19', range:'Médio', type:'P', sp:'2' },
      { id:'w-subm', name:'Submetralhadora', prof:'Tática', emp:'1 Mão', cat:'I', dmg:'2d6', crit:'19/x3', range:'Curto', type:'B', sp:'1' },
      { id:'w-espingarda', name:'Espingarda', prof:'Tática', emp:'2 Mãos', cat:'I', dmg:'4d6', crit:'x3', range:'Curto', type:'B', sp:'2' },
      { id:'w-fuzil-assalto', name:'Fuzil de Assalto', prof:'Tática', emp:'2 Mãos', cat:'II', dmg:'2d10', crit:'19/x3', range:'Médio', type:'B', sp:'2' },
      { id:'w-fuzil-prec', name:'Fuzil de Precisão', prof:'Tática', emp:'2 Mãos', cat:'III', dmg:'2d10', crit:'19/x3', range:'Longo', type:'B', sp:'2' },
      { id:'w-bazuca', name:'Bazuca', prof:'Pesada', emp:'2 Mãos', cat:'III', dmg:'10d8', crit:'x2', range:'Médio', type:'I', sp:'2' },
      { id:'w-lanca-chamas', name:'Lança-chamas', prof:'Pesada', emp:'2 Mãos', cat:'III', dmg:'6d6', crit:'x2', range:'Curto', type:'Fogo', sp:'2' },
      { id:'w-metralhadora', name:'Metralhadora', prof:'Pesada', emp:'2 Mãos', cat:'II', dmg:'2d12', crit:'19/x3', range:'Médio', type:'B', sp:'2' }
    ];

    const AMMO_TABLE = [
      ['Balas curtas', '0', '1'],
      ['Balas longas', 'I', '1'],
      ['Cartuchos', 'I', '1'],
      ['Combustível', 'I', '1'],
      ['Flechas', '0', '1'],
      ['Foguete', 'I', '1']
    ];

    const ARMOR_TABLE = [
      ['Proteção Leve', '+5', 'I', '2'],
      ['Proteção Pesada', '+10', 'II', '5'],
      ['Escudo', '+2', '0', '2']
    ];

    const WEAPON_MODS = [
      ['Perigosa', 'Corpo a corpo', '+2 na margem de ameaça.'],
      ['Tática', 'Corpo a corpo / Fogo', 'Pode sacar a arma como ação livre.'],
      ['Alongada', 'Arma de fogo', '+2 em testes de ataque.'],
      ['Calibre Grosso', 'Arma de fogo', 'Aumenta o dano em +1 dado do mesmo tipo.'],
      ['Compensador', 'Arma de fogo', 'Anula a penalidade por rajadas.'],
      ['Ferrolho Automático', 'Arma de fogo', 'A arma se torna automática (pode dar rajada).'],
      ['Mira Laser', 'Arma de fogo', '+2 na margem de ameaça.'],
      ['Mira Telescópica', 'Arma de fogo', 'Aumenta o alcance da arma e de Ataque Furtivo.']
    ];

    const ARMOR_MODS = [
      ['Reforçada', 'Aumenta a Defesa em +2 e o espaço ocupado em +1 (incompatível com Discreta).']
    ];

    const MANEUVERS = [
      { id: 'man-agarrar', name: 'Agarrar', text: 'Alvo fica desprevenido, imóvel e -2 em ataques. Você fica com 1 mão ocupada e move metade do deslocamento. Escapar exige ação padrão + manobra oposta.' },
      { id: 'man-derrubar', name: 'Derrubar', text: 'Derruba o alvo (condição caído).' },
      { id: 'man-desarmar', name: 'Desarmar', text: 'Derruba item que o alvo segura (vencer por 5+ arremessa mais forte).' },
      { id: 'man-empurrar', name: 'Empurrar', text: 'Empurra 1,5m (+1,5m por 5 pontos de diferença). Precipício permite Reflexos DT 20.' },
      { id: 'man-quebrar', name: 'Quebrar / Separar', text: 'Ataca um item que o alvo segura para danificá-lo.' },
      { id: 'man-atropelar', name: 'Atropelar', text: 'Avança e derruba o alvo (ação padrão, ou livre em investida).' }
    ];

    const CONDITIONS = [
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
      { id: 'cond-vulneravel', name: 'Vulnerável', type: 'Combate', text: 'Sofre -2 na Defesa.' }
    ];

    const INTERLUDE_ACTIONS = [
      { id: 'int-alimentar', name: 'Alimentar-se', tag: '1x por interlúdio', text: 'Prato Favorito (+2 SAN ao Relaxar), Nutritivo (+1 nível PV ao Dormir), Energético (+1 nível PE ao Dormir) ou Rápido (+5 em Revisar Caso).' },
      { id: 'int-dormir', name: 'Dormir', tag: '1x por interlúdio', text: 'Recupera PV e PE = limite de PE/rodada × condição: Precário (0,5x), Normal (1x), Confortável (2x), Luxuoso (3x).' },
      { id: 'int-relaxar', name: 'Relaxar', tag: '1x por interlúdio', text: 'Como Dormir, mas recupera SAN. +1 SAN extra para cada agente que relaxar junto.' },
      { id: 'int-exercitar', name: 'Exercitar-se', tag: 'Até VIG', text: '+1d6 em um teste de AGI, FOR ou VIG (1 bônus por teste).' },
      { id: 'int-ler', name: 'Ler', tag: 'Até INT', text: '+1d6 em um teste de INT ou PRE até o fim da missão (1 bônus por teste).' },
      { id: 'int-manutencao', name: 'Manutenção', tag: 'Item', text: 'Conserta item quebrado, restaurando os PV dele ao máximo.' },
      { id: 'int-revisar', name: 'Revisar Caso', tag: 'Repetível', text: 'Escolha uma cena e uma perícia: se passar, recebe pista complementar que deixou passar.' }
    ];

    // ESCUDO 2 — SANIDADE (transcrito fielmente da image_0a264a.jpg)
    const INSANITY_TABLE = [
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
      [20, 'Apenas o fim das coisas deve ser celebrado. E você precisa dar fim.']
    ];

    const INSPIRATION_TABLE = [
      { range: '1–2', min: 1, max: 2, name: 'Chamas da Vingança', text: 'Até o final da cena, o personagem escolhido recebe +5 em testes de ataque contra o ser que causou a sua morte.' },
      { range: '3–4', min: 3, max: 4, name: 'Força do Ódio', text: 'O personagem escolhido recebe +2 em Força até o final da cena e, no seu próximo turno, pode realizar uma ação padrão adicional.' },
      { range: '5–6', min: 5, max: 6, name: 'Mente em Luto', text: 'O personagem escolhido recebe resistência mental 10 até o final da cena.' },
      { range: '7–8', min: 7, max: 8, name: 'Resoluto', text: 'O personagem escolhido recupera 4d8+4 PV e 2d6 PE.' },
      { range: '9–10', min: 9, max: 10, name: 'Loucura Selvagem', text: 'Qualquer efeito de paralisia que estivesse afetando o personagem escolhido se encerra automaticamente e, no seu próximo turno, ele pode realizar uma ação padrão adicional.' }
    ];

    const NON_LETHAL_TABLE = [
      { roll: 1, name: 'A Culpa É Toda Sua', text: 'Passa a odiar um membro do grupo. No início de cada cena, role um dado qualquer: em ímpar, deve atacar o alvo do seu ódio até matá-lo ou ser morto (só ataca outros se estiverem mais perto).' },
      { roll: 2, name: 'Euforia Catatônica', text: 'Seu limite de PE por turno dobra, mas você não pode recuperar PE de nenhuma forma e perde 1d10 PE no início de cada cena. Ao chegar a 0 PE, entra em catatonia irreversível (atordoado permanente).' },
      { roll: 3, name: 'Alucinações', text: 'No início de cada cena, faz Vontade (DT 20 +5 por teste já realizado). Se falhar, gasta o 1º turno interagindo com a alucinação. Falha por 5+ = catatonia irreversível.' },
      { roll: 4, name: 'Fúria Homicida', text: 'Recebe +2 em ataques e dano corpo a corpo. No início de cada cena, Vontade (DT 20 +5 por teste já realizado); se falhar, ataca qualquer ser visível, mesmo aliados, sem fugir ou se render.' },
      { roll: 5, name: 'Amnésia Paranormal', text: 'Perde toda a memória e todos os poderes de classe. Para cada proficiência e perícia, role um dado qualquer: em ímpar, perde a proficiência ou perícia.' },
      { roll: 6, name: 'Descontrole Mortal', text: 'No início de cada cena (ou rodada em cena de ação/investigação), role um dado qualquer: em ímpar, gasta seu turno inteiro usando seus ataques ou habilidades de maior dano em si mesmo.' }
    ];

    const SKILLS = [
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
      { name: 'Vontade', attr: 'PRE', trained: false, load: false, kit: false, use: 'Resistência mental, medo e testes de loucura não letal.' }
    ];

    // =========================================================================
    // STATE & PERSISTENCE
    // =========================================================================
    function safeGet(k, fb) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; } }
    function safeSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }

    let state = {
      activeTab: 'overview',
      condFilter: 'Todas',
      skillAttr: 'ALL',
      weaponFilter: 'Todas',
      trainedOnly: false,
      searchQuery: '',
      searchCat: 'all',
      pinnedIds: safeGet('op_v13_pins', []),
      combatants: safeGet('op_v13_combatants', [
        { id: 'demo-1', name: 'Agente (Exemplo)', init: 18, hp: 32, hpMax: 32, pe: 8, peMax: 8, san: 16, sanMax: 16, conditions: [] },
        { id: 'demo-2', name: 'Zumbi de Sangue (Exemplo)', init: 12, hp: 45, hpMax: 45, pe: 0, peMax: 0, san: 0, sanMax: 0, conditions: [] }
      ]),
      turnIndex: 0,
      round: 1,
      rollHistory: safeGet('op_v13_rolls', [])
    };

    const SEARCH_INDEX = [
      ...ACTIONS.map(a => ({ id: a.id, category: 'Ação', title: a.name, badge: a.type, text: a.text })),
      ...SITUATIONS.map(s => ({ id: s.id, category: 'Situação', title: s.name, badge: 'Regra Especial', text: s.text })),
      ...MANEUVERS.map(m => ({ id: m.id, category: 'Ação', title: `Manobra: ${m.name}`, badge: 'Luta oposto', text: m.text })),
      ...EQUIP_RULES.map(e => ({ id: e.id, category: 'Equipamento', title: e.name, badge: 'Armas', text: e.text })),
      ...WEAPONS.map(w => ({ id: w.id, category: 'Equipamento', title: `Arma: ${w.name}`, badge: `${w.prof} • Cat. ${w.cat}`, text: `Dano ${w.dmg}, Crítico ${w.crit}, Alcance ${w.range}, Tipo ${w.type}, ${w.emp}, ${w.sp} espaço(s).` })),
      ...AMMO_TABLE.map(([n,c,sp]) => ({ id: `ammo-${n}`, category: 'Equipamento', title: `Munição: ${n}`, badge: `Cat. ${c}`, text: `Ocupa ${sp} espaço(s).` })),
      ...ARMOR_TABLE.map(([n,d,c,sp]) => ({ id: `arm-${n}`, category: 'Equipamento', title: n, badge: `Def ${d} • Cat. ${c}`, text: `Fornece ${d} na Defesa e ocupa ${sp} espaços.` })),
      ...WEAPON_MODS.map(([n,u,e]) => ({ id: `wm-${n}`, category: 'Equipamento', title: `Modificação: ${n}`, badge: u, text: e })),
      ...CONDITIONS.map(c => ({ id: c.id, category: 'Condição', title: c.name, badge: c.v13 ? `${c.type} • v1.3` : c.type, text: c.text })),
      ...INTERLUDE_ACTIONS.map(a => ({ id: a.id, category: 'Interlúdio', title: a.name, badge: a.tag, text: a.text })),
      ...INSANITY_TABLE.map(([n, t]) => ({ id: `ins-${n}`, category: 'Sanidade', title: `Insanidade #${n} (1d20)`, badge: 'Tabela 5.1', text: t })),
      ...INSPIRATION_TABLE.map(i => ({ id: `insp-${i.range}`, category: 'Sanidade', title: `Inspiração Resoluta: ${i.name}`, badge: `1d10: ${i.range}`, text: i.text })),
      ...NON_LETHAL_TABLE.map(n => ({ id: `nl-${n.roll}`, category: 'Sanidade', title: `Loucura Não Letal: ${n.name}`, badge: `1d6: ${n.roll}`, text: n.text })),
      ...SKILLS.map(s => ({ id: `sk-${s.name}`, category: 'Perícia', title: s.name, badge: `${s.attr}${s.trained ? ' • Treinada' : ''}`, text: s.use })),
      { id: 'dt-tab', category: 'DT', title: 'Tabela de Dificuldades (DT 5 a 35)', badge: 'Escudo 1', text: 'Fácil 5, Média 10, Difícil 15, Muito Difícil 20, Formidável 25, Heroica 30, Quase Impossível 35.' },
      { id: 'dt-ajuda', category: 'DT', title: 'Ajuda', badge: 'Escudo 1', text: 'Cada ajudante testa DT 10: sucesso dá +1 ao líder (+1 extra a cada 10 pontos acima de 10).' },
      { id: 'dt-tentativas', category: 'DT', title: 'Novas Tentativas', badge: 'Escudo 1', text: 'Em geral não é permitido tentar novamente após falhar, salvo situações variadas ou penalidade (+5 DT em portas).' }
    ];

    function esc(s) { return String(s).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }
    function highlight(text, q) {
      const safe = esc(text);
      if (!q) return safe;
      const eq = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return safe.replace(new RegExp(`(${eq})`, 'gi'), '<mark class="highlight-mark">$1</mark>');
    }
    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(window._tt);
      window._tt = setTimeout(() => el.classList.add('hidden'), 2000);
    }
    function pinBtn(id) {
      const p = state.pinnedIds.includes(id);
      return `<button type="button" data-pin="${id}" class="pin-btn ${p ? 'pin-btn--on' : 'pin-btn--off'}" title="${p ? 'Desafixar' : 'Fixar'}"><i data-lucide="pin" class="icon-sm"></i></button>`;
    }
    function togglePin(id) {
      const idx = state.pinnedIds.indexOf(id);
      if (idx >= 0) { state.pinnedIds.splice(idx, 1); showToast('Removido dos fixados'); }
      else { state.pinnedIds.push(id); showToast('Regra fixada'); }
      safeSet('op_v13_pins', state.pinnedIds);
      document.getElementById('pinCount').textContent = state.pinnedIds.length;
      renderPinned();
      if (state.searchQuery) renderSearch();
      renderCardsAll();
    }

    // =========================================================================
    // RENDERERS
    // =========================================================================
    function renderCardsAll() {
      document.getElementById('actionsGrid').innerHTML = ACTIONS.map(a => `
        <div class="shield-card card">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="shield-subbar subbar-tag inline-block text-9 font-bold">${esc(a.type)}</span>
              <h4 class="card-title mt-1">${esc(a.name)}</h4>
            </div>
            ${pinBtn(a.id)}
          </div>
          <p class="card-text mt-1-5 leading-snug">${esc(a.text)}</p>
        </div>`).join('');

      document.getElementById('situationsGrid').innerHTML = SITUATIONS.map(s => `
        <div class="shield-card card">
          <div class="flex items-start justify-between gap-2">
            <h4 class="card-title-accent">${esc(s.name)}</h4>
            ${pinBtn(s.id)}
          </div>
          <p class="card-text mt-1 leading-snug">${esc(s.text)}</p>
        </div>`).join('');

      document.getElementById('maneuversGrid').innerHTML = MANEUVERS.map(m => `
        <div class="shield-card card">
          <div class="flex items-start justify-between gap-2">
            <h4 class="card-title">${esc(m.name)}</h4>
            ${pinBtn(m.id)}
          </div>
          <p class="card-text mt-1 leading-snug">${esc(m.text)}</p>
        </div>`).join('');

      document.getElementById('interludeGrid').innerHTML = INTERLUDE_ACTIONS.map(i => `
        <div class="shield-card card">
          <div class="flex items-start justify-between gap-2">
            <div>
              <h4 class="card-title">${esc(i.name)}</h4>
              <span class="text-10 font-bold text-crimson">${esc(i.tag)}</span>
            </div>
            ${pinBtn(i.id)}
          </div>
          <p class="card-text mt-1 leading-snug">${esc(i.text)}</p>
        </div>`).join('');

      document.getElementById('equipRulesGrid').innerHTML = EQUIP_RULES.map(e => `
        <div class="shield-card card">
          <div class="flex items-start justify-between gap-2">
            <h4 class="card-title">${esc(e.name)}</h4>
            ${pinBtn(e.id)}
          </div>
          <p class="card-text mt-1 leading-snug">${esc(e.text)}</p>
        </div>`).join('');

      renderEquipTables();
      renderConditions();
      lucide.createIcons();
    }

    function renderEquipTables() {
      const wf = state.weaponFilter || 'Todas';
      const wList = wf === 'Todas' ? WEAPONS : WEAPONS.filter(w => w.prof === wf);
      document.getElementById('weaponsTableBody').innerHTML = wList.map(w => `
        <tr class="data-row">
          <td class="cell font-bold text-ink-950 whitespace-nowrap">${esc(w.name)}</td>
          <td class="cell-sm text-11 text-ink-700 whitespace-nowrap">${esc(w.prof)} • ${esc(w.emp)}</td>
          <td class="cell-sm text-center font-mono font-bold">${w.cat}</td>
          <td class="cell-sm text-center font-mono font-bold text-crimson">${w.dmg}</td>
          <td class="cell-sm text-center font-mono">${w.crit}</td>
          <td class="cell-sm text-center">${w.range}</td>
          <td class="cell-sm text-center font-mono font-bold">${w.type}</td>
          <td class="cell-sm text-center font-mono">${w.sp}</td>
        </tr>`).join('');

      document.getElementById('ammoTableBody').innerHTML = AMMO_TABLE.map(([n,c,sp]) => `
        <tr class="data-row"><td class="cell font-bold">${esc(n)}</td><td class="cell-sm text-center font-mono">${c}</td><td class="cell-sm text-center font-mono">${sp}</td></tr>`).join('');

      document.getElementById('armorTableBody').innerHTML = ARMOR_TABLE.map(([n,d,c,sp]) => `
        <tr class="data-row"><td class="cell font-bold">${esc(n)}</td><td class="cell-sm text-center font-mono font-bold text-emerald-800">${d}</td><td class="cell-sm text-center font-mono">${c}</td><td class="cell-sm text-center font-mono">${sp}</td></tr>`).join('');

      document.getElementById('weaponModsBody').innerHTML = WEAPON_MODS.map(([n,u,e]) => `
        <tr class="data-row"><td class="cell font-bold whitespace-nowrap">${esc(n)}</td><td class="cell-sm text-10 text-ink-600 whitespace-nowrap">${esc(u)}</td><td class="cell">${esc(e)}</td></tr>`).join('');

      document.getElementById('armorModsBody').innerHTML = ARMOR_MODS.map(([n,e]) => `
        <tr class="data-row"><td class="cell font-bold whitespace-nowrap">${esc(n)}</td><td class="cell">${esc(e)}</td></tr>`).join('');
    }

    function renderConditionFilters() {
      const types = ['Todas', ...new Set(CONDITIONS.map(c => c.type))];
      document.getElementById('condFilterChips').innerHTML = types.map(t => {
        const act = state.condFilter === t;
        return `<button type="button" data-cfilter="${t}" class="chip chip--11 chip--bold chip--deep chip--hover ${act ? 'is-active' : ''}">${t}</button>`;
      }).join('');
    }

    function renderConditions() {
      const list = state.condFilter === 'Todas' ? CONDITIONS : CONDITIONS.filter(c => c.type === state.condFilter);
      document.getElementById('conditionsGrid').innerHTML = list.map(c => `
        <article class="shield-card card ${c.v13 ? 'card--v13' : ''}">
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 class="card-title">${esc(c.name)} ${c.v13 ? '<span class="badge-version">v1.3</span>' : ''}</h3>
              <span class="text-10 font-semibold text-ink-600">${esc(c.type)}</span>
            </div>
            ${pinBtn(c.id)}
          </div>
          <p class="card-text mt-1-5 leading-snug">${esc(c.text)}</p>
        </article>`).join('');
      lucide.createIcons();
    }

    function renderSanityTables() {
      document.getElementById('insanityTableBody').innerHTML = INSANITY_TABLE.map(([n, t]) => `
        <tr id="ins-row-${n}" class="data-row-fade">
          <td class="cell font-mono font-bold text-crimson">${n}</td>
          <td class="cell text-ink-900">${esc(t)}</td>
        </tr>`).join('');

      document.getElementById('inspirationList').innerHTML = INSPIRATION_TABLE.map(i => `
        <div id="insp-row-${i.range}" class="shield-card card-md">
          <div class="flex items-center gap-2">
            <span class="shield-subbar subbar-tag font-mono text-10 font-bold">${i.range}</span>
            <h4 class="card-title">${esc(i.name)}</h4>
          </div>
          <p class="card-text mt-1">${esc(i.text)}</p>
        </div>`).join('');

      document.getElementById('nonLethalList').innerHTML = NON_LETHAL_TABLE.map(n => `
        <div id="nl-row-${n.roll}" class="shield-card card-md">
          <div class="flex items-center gap-2">
            <span class="shield-subbar subbar-tag font-mono text-10 font-bold">${n.roll}</span>
            <h4 class="card-title">${esc(n.name)}</h4>
          </div>
          <p class="card-text mt-1">${esc(n.text)}</p>
        </div>`).join('');
    }

    function renderSkills() {
      let list = SKILLS;
      if (state.skillAttr !== 'ALL') list = list.filter(s => s.attr === state.skillAttr);
      if (state.trainedOnly) list = list.filter(s => s.trained);
      document.getElementById('skillsTableBody').innerHTML = list.map(s => `
        <tr class="data-row">
          <td class="cell-tall font-bold text-ink-950 whitespace-nowrap">${esc(s.name)}</td>
          <td class="cell-tall-sm font-mono font-bold text-crimson">${s.attr}</td>
          <td class="cell-tall-sm text-center font-bold">${s.trained ? 'Sim' : '—'}</td>
          <td class="cell-tall-sm text-center">${s.load ? 'Sim' : '—'}</td>
          <td class="cell-tall-sm text-center">${s.kit ? 'Sim' : '—'}</td>
          <td class="cell-tall text-ink-800">${esc(s.use)}</td>
        </tr>`).join('');
    }

    function renderSearch() {
      const sec = document.getElementById('searchResultsSection');
      const grid = document.getElementById('searchResultsGrid');
      const q = state.searchQuery.trim().toLowerCase();
      if (!q) { sec.classList.add('hidden'); return; }
      sec.classList.remove('hidden');
      const matches = SEARCH_INDEX.filter(it => {
        const txt = (it.title + ' ' + it.badge + ' ' + it.text + ' ' + it.category).toLowerCase().includes(q);
        const cat = state.searchCat === 'all' || it.category === state.searchCat;
        return txt && cat;
      });
      document.getElementById('searchCount').textContent = matches.length;
      if (matches.length === 0) {
        grid.innerHTML = `<p class="col-span-full py-4 text-center text-xs text-ink-700">Nenhum resultado para "${esc(state.searchQuery)}".</p>`;
        return;
      }
      grid.innerHTML = matches.slice(0, 36).map(m => `
        <div class="shield-card card">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="shield-subbar subbar-tag text-9 font-bold">${esc(m.category)}</span>
              <span class="ml-1 text-10 font-semibold text-ink-600">${esc(m.badge)}</span>
              <h4 class="card-title mt-1">${highlight(m.title, state.searchQuery.trim())}</h4>
            </div>
            ${pinBtn(m.id)}
          </div>
          <p class="mt-1 text-11 text-ink-800">${highlight(m.text, state.searchQuery.trim())}</p>
        </div>`).join('');
      lucide.createIcons();
    }

    function renderPinned() {
      const el = document.getElementById('pinnedList');
      if (state.pinnedIds.length === 0) {
        el.innerHTML = `<p class="text-xs text-ink-600 text-center py-8">Nenhuma regra fixada ainda.<br/>Clique no alfinete em qualquer card.</p>`;
        return;
      }
      const items = state.pinnedIds.map(id => SEARCH_INDEX.find(x => x.id === id)).filter(Boolean);
      el.innerHTML = items.map(m => `
        <div class="shield-card card">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="text-9 font-bold uppercase text-crimson">${esc(m.category)}</span>
              <h4 class="card-title">${esc(m.title)}</h4>
            </div>
            <button type="button" data-pin="${m.id}" class="link-btn-muted p-1"><i data-lucide="x" class="icon-sm"></i></button>
          </div>
          <p class="mt-1 text-11 text-ink-800">${esc(m.text)}</p>
        </div>`).join('');
      lucide.createIcons();
    }

    function renderCombatants() {
      const el = document.getElementById('combatantsList');
      document.getElementById('roundNumber').textContent = state.round;
      if (state.combatants.length === 0) {
        el.innerHTML = `<div class="shield-card p-6 text-center text-xs text-ink-600">Nenhum combatente na cena.</div>`;
        return;
      }
      if (state.turnIndex >= state.combatants.length) state.turnIndex = 0;
      const condOpts = ['Abalado','Agarrado','Apavorado','Caído','Desprevenido','Enlouquecendo','Morrendo','Perturbado','Sangrando','Vulnerável'];
      el.innerHTML = state.combatants.map((c, idx) => {
        const active = idx === state.turnIndex;
        const pct = c.hpMax > 0 ? Math.max(0, Math.min(100, (c.hp / c.hpMax) * 100)) : 0;
        return `
        <div class="shield-card card ${active ? 'card--active' : ''}">
          <div class="combatant-row">
            <div class="flex items-center gap-3 min-w-0">
              <div class="init-box ${active ? 'init-box--active' : ''}">
                <span class="text-8 uppercase leading-none opacity-80">INI</span>
                <span class="font-mono text-sm font-bold">${c.init}</span>
              </div>
              <div class="min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="font-extrabold text-sm text-ink-950 truncate">${esc(c.name)}</span>
                  ${active ? '<span class="badge-turn">Turno</span>' : ''}
                </div>
                <div class="mt-1 flex flex-wrap gap-1">
                  ${c.conditions.map(cd => `<button type="button" data-rmcond="${c.id}|${cd}" class="cond-chip">${esc(cd)} ×</button>`).join('')}
                  <select data-addcond="${c.id}" class="add-cond-select">
                    <option value="">+ condição</option>
                    ${condOpts.map(o => `<option value="${o}">${o}</option>`).join('')}
                  </select>
                </div>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <div class="stat-box flex items-center gap-1">
                <span class="font-bold text-crimson">PV</span>
                <button type="button" data-stat="${c.id}|hp|-5" class="stepper-minus">-5</button>
                <button type="button" data-stat="${c.id}|hp|-1" class="stepper-minus">-1</button>
                <span class="font-mono font-bold w-11 text-center">${c.hp}/${c.hpMax}</span>
                <button type="button" data-stat="${c.id}|hp|1" class="stepper-plus">+1</button>
                <button type="button" data-stat="${c.id}|hp|5" class="stepper-plus">+5</button>
              </div>
              <div class="stat-box flex items-center gap-1">
                <span class="font-bold text-ink-800">PE</span>
                <button type="button" data-stat="${c.id}|pe|-1" class="stepper-neutral">-</button>
                <span class="font-mono font-bold w-9 text-center">${c.pe}/${c.peMax}</span>
                <button type="button" data-stat="${c.id}|pe|1" class="stepper-neutral">+</button>
              </div>
              <div class="stat-box flex items-center gap-1">
                <span class="font-bold text-purple-800">SAN</span>
                <button type="button" data-stat="${c.id}|san|-1" class="stepper-neutral">-</button>
                <span class="font-mono font-bold w-9 text-center">${c.san}/${c.sanMax}</span>
                <button type="button" data-stat="${c.id}|san|1" class="stepper-neutral">+</button>
              </div>
              <button type="button" data-rmcombatant="${c.id}" class="link-btn-muted p-1"><i data-lucide="trash-2" class="icon-md"></i></button>
            </div>
          </div>
          <div class="hp-track mt-2">
            <div class="hp-fill ${pct > 50 ? 'hp-fill--ok' : pct > 25 ? 'hp-fill--warn' : 'hp-fill--low'}" style="width:${pct}%"></div>
          </div>
        </div>`;
      }).join('');
      lucide.createIcons();
    }

    function rollDie(s) { return Math.floor(Math.random() * s) + 1; }
    function recordRoll(label, total, detail) {
      const box = document.getElementById('lastRollBox');
      box.classList.remove('hidden', 'dice-pop'); void box.offsetWidth; box.classList.add('dice-pop');
      document.getElementById('lastRollLabel').textContent = label;
      document.getElementById('lastRollTotal').textContent = total;
      document.getElementById('lastRollDetail').textContent = detail;
      state.rollHistory.unshift({ label, total, detail });
      state.rollHistory = state.rollHistory.slice(0, 15);
      safeSet('op_v13_rolls', state.rollHistory);
      renderRollHistory();
    }
    function renderRollHistory() {
      const el = document.getElementById('rollHistoryList');
      if (state.rollHistory.length === 0) { el.innerHTML = `<p class="text-11 text-ink-600">Nenhuma rolagem.</p>`; return; }
      el.innerHTML = state.rollHistory.map(r => `
        <div class="shield-card flex items-center justify-between gap-2 px-2-5 py-1-5">
          <div class="min-w-0">
            <p class="truncate text-11 font-bold text-ink-950">${esc(r.label)}</p>
            <p class="truncate font-mono text-10 text-ink-600">${esc(r.detail)}</p>
          </div>
          <span class="font-mono text-sm font-extrabold text-crimson shrink-0">${r.total}</span>
        </div>`).join('');
    }

    function switchTab(id) {
      state.activeTab = id;
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById(`tab-${id}`)?.classList.remove('hidden');
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === id));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function openDrawer(id) {
      document.getElementById('diceDrawer').classList.add('drawer--closed');
      document.getElementById('pinDrawer').classList.add('drawer--closed');
      document.getElementById(id).classList.remove('drawer--closed');
      document.getElementById('drawerBackdrop').classList.remove('hidden');
    }
    function closeDrawers() {
      document.getElementById('diceDrawer').classList.add('drawer--closed');
      document.getElementById('pinDrawer').classList.add('drawer--closed');
      document.getElementById('drawerBackdrop').classList.add('hidden');
    }

    // =========================================================================
    // INIT & EVENTS
    // =========================================================================
    document.addEventListener('DOMContentLoaded', () => {
      renderConditionFilters();
      renderCardsAll();
      renderSanityTables();
      renderSkills();
      renderCombatants();
      renderPinned();
      renderRollHistory();
      document.getElementById('pinCount').textContent = state.pinnedIds.length;

      const gmNotes = document.getElementById('gmNotes');
      gmNotes.value = safeGet('op_v13_notes', '');
      gmNotes.addEventListener('input', () => {
        safeSet('op_v13_notes', gmNotes.value);
        const ind = document.getElementById('notesSavedIndicator');
        ind.classList.remove('opacity-0');
        clearTimeout(window._ni); window._ni = setTimeout(() => ind.classList.add('opacity-0'), 1100);
      });
      document.getElementById('clearNotesBtn').addEventListener('click', () => { gmNotes.value = ''; safeSet('op_v13_notes', ''); });

      document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
      document.querySelectorAll('.goto-btn').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.goto)));

      const si = document.getElementById('globalSearch');
      const cs = document.getElementById('clearSearchBtn');
      si.addEventListener('input', () => { state.searchQuery = si.value; cs.classList.toggle('hidden', !si.value); renderSearch(); });
      cs.addEventListener('click', () => { si.value = ''; state.searchQuery = ''; cs.classList.add('hidden'); renderSearch(); si.focus(); });
      document.getElementById('searchCategoryFilters').addEventListener('click', e => {
        const b = e.target.closest('.scat-btn'); if (!b) return;
        state.searchCat = b.dataset.scat;
        document.querySelectorAll('.scat-btn').forEach(x => {
          const act = x.dataset.scat === state.searchCat;
          x.className = `scat-btn chip chip--11 chip--bold ${act ? 'is-active' : ''}`;
        });
        renderSearch();
      });

      document.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); si.focus(); si.select(); }
        else if (e.key === '/' && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) { e.preventDefault(); si.focus(); }
        else if (e.key === 'Escape') closeDrawers();
      });

      document.body.addEventListener('click', e => {
        const p = e.target.closest('[data-pin]'); if (p) togglePin(p.dataset.pin);
        const wf = e.target.closest('[data-wfilter]');
        if (wf) {
          state.weaponFilter = wf.dataset.wfilter;
          document.querySelectorAll('.wfilter-btn').forEach(b => {
            const act = b.dataset.wfilter === state.weaponFilter;
            b.className = `wfilter-btn chip chip--11 chip--bold chip--deep ${act ? 'is-active' : ''}`;
          });
          renderEquipTables();
        }
        const cf = e.target.closest('[data-cfilter]'); if (cf) { state.condFilter = cf.dataset.cfilter; renderConditionFilters(); renderConditions(); }
        const st = e.target.closest('[data-stat]'); if (st) {
          const [id, field, d] = st.dataset.stat.split('|');
          const c = state.combatants.find(x => x.id === id);
          if (c) { c[field] = Math.max(0, Math.min(c[field + 'Max'] || 999, c[field] + Number(d))); safeSet('op_v13_combatants', state.combatants); renderCombatants(); }
        }
        const rc = e.target.closest('[data-rmcond]'); if (rc) {
          const [id, cd] = rc.dataset.rmcond.split('|');
          const c = state.combatants.find(x => x.id === id);
          if (c) { c.conditions = c.conditions.filter(x => x !== cd); safeSet('op_v13_combatants', state.combatants); renderCombatants(); }
        }
        const rmc = e.target.closest('[data-rmcombatant]'); if (rmc) {
          state.combatants = state.combatants.filter(x => x.id !== rmc.dataset.rmcombatant);
          safeSet('op_v13_combatants', state.combatants); renderCombatants();
        }
      });

      document.body.addEventListener('change', e => {
        if (e.target.classList.contains('add-cond-select') && e.target.value) {
          const c = state.combatants.find(x => x.id === e.target.dataset.addcond);
          if (c && !c.conditions.includes(e.target.value)) { c.conditions.push(e.target.value); safeSet('op_v13_combatants', state.combatants); }
          renderCombatants();
        }
      });

      // Sanity random rollers
      document.getElementById('rollInsanityBtn').addEventListener('click', () => {
        const r = rollDie(20);
        const [, text] = INSANITY_TABLE[r - 1];
        const box = document.getElementById('insanityRollResult');
        box.classList.remove('hidden');
        box.textContent = `1d20 → ${r}: ${text}`;
        recordRoll('Efeito de Insanidade (1d20)', r, text.slice(0, 40) + '...');
      });
      document.getElementById('rollInspirationBtn').addEventListener('click', () => {
        const r = rollDie(10);
        const entry = INSPIRATION_TABLE.find(x => r >= x.min && r <= x.max);
        const box = document.getElementById('inspirationRollResult');
        box.classList.remove('hidden');
        box.textContent = `1d10 → ${r} (${entry.name}): ${entry.text}`;
        recordRoll('Inspiração Resoluta (1d10)', r, entry.name);
      });
      document.getElementById('rollNonLethalBtn').addEventListener('click', () => {
        const r = rollDie(6);
        const entry = NON_LETHAL_TABLE[r - 1];
        const box = document.getElementById('nonLethalRollResult');
        box.classList.remove('hidden');
        box.textContent = `1d6 → ${r} (${entry.name}): ${entry.text}`;
        recordRoll('Loucura Não Letal (1d6)', r, entry.name);
      });

      // Skill filters
      document.getElementById('skillAttrFilters').addEventListener('click', e => {
        const b = e.target.closest('[data-attr]'); if (!b) return;
        state.skillAttr = b.dataset.attr;
        document.querySelectorAll('.attr-btn').forEach(x => {
          const act = x.dataset.attr === state.skillAttr;
          x.className = `attr-btn chip chip--12 chip--bold ${act ? 'is-active' : ''}`;
        });
        renderSkills();
      });
      document.getElementById('toggleTrainedOnlyBtn').addEventListener('click', function () {
        state.trainedOnly = !state.trainedOnly;
        this.className = `chip chip--12 chip--bold chip--crimson ${state.trainedOnly ? 'is-active' : ''}`;
        renderSkills();
      });

      // Combat tracker controls
      document.getElementById('addCombatantForm').addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('cName').value.trim(); if (!name) return;
        const hp = Math.max(1, Number(document.getElementById('cHp').value) || 1);
        const pe = Math.max(0, Number(document.getElementById('cPe').value) || 0);
        const san = Math.max(0, Number(document.getElementById('cSan').value) || 0);
        state.combatants.push({ id: 'c-' + Date.now(), name, init: Number(document.getElementById('cInit').value) || 0, hp, hpMax: hp, pe, peMax: pe, san, sanMax: san, conditions: [] });
        safeSet('op_v13_combatants', state.combatants);
        e.target.reset();
        document.getElementById('cInit').value = 15; document.getElementById('cHp').value = 45; document.getElementById('cPe').value = 10; document.getElementById('cSan').value = 20;
        renderCombatants();
      });
      document.getElementById('nextTurnBtn').addEventListener('click', () => {
        if (!state.combatants.length) return;
        state.turnIndex++; if (state.turnIndex >= state.combatants.length) { state.turnIndex = 0; state.round++; }
        renderCombatants();
      });
      document.getElementById('prevTurnBtn').addEventListener('click', () => {
        if (!state.combatants.length) return;
        state.turnIndex--; if (state.turnIndex < 0) { state.turnIndex = state.combatants.length - 1; state.round = Math.max(1, state.round - 1); }
        renderCombatants();
      });
      document.getElementById('sortInitBtn').addEventListener('click', () => {
        state.combatants.sort((a, b) => b.init - a.init); state.turnIndex = 0; safeSet('op_v13_combatants', state.combatants); renderCombatants(); showToast('Iniciativa ordenada');
      });

      // Drawers & Dice
      document.getElementById('openDiceDrawerBtn').addEventListener('click', () => openDrawer('diceDrawer'));
      document.getElementById('openDiceDrawerBtnDesktop').addEventListener('click', () => openDrawer('diceDrawer'));
      document.getElementById('closeDiceDrawerBtn').addEventListener('click', closeDrawers);
      document.getElementById('togglePinPanelBtn').addEventListener('click', () => openDrawer('pinDrawer'));
      document.getElementById('closePinDrawerBtn').addEventListener('click', closeDrawers);
      document.getElementById('drawerBackdrop').addEventListener('click', closeDrawers);

      document.querySelectorAll('.bonus-chip').forEach(b => b.addEventListener('click', () => { document.getElementById('diceBonus').value = b.dataset.setbonus; }));
      document.getElementById('rollSkillBtn').addEventListener('click', () => {
        const attr = Math.max(0, Math.min(6, Number(document.getElementById('diceAttr').value) || 0));
        const bonus = Number(document.getElementById('diceBonus').value) || 0;
        const cnt = attr === 0 ? 2 : attr;
        const rolls = Array.from({ length: cnt }, () => rollDie(20));
        const pick = attr === 0 ? Math.min(...rolls) : Math.max(...rolls);
        recordRoll(`Teste (${attr === 0 ? 'menor 2d20' : `maior ${cnt}d20`}) ${bonus >= 0 ? '+' : ''}${bonus}`, pick + bonus, `[${rolls.join(', ')}] → ${pick}`);
      });
      function rollExpr(expr) {
        const m = expr.replace(/\s+/g,'').toLowerCase().match(/^(\d*)d(\d+)([+-]\d+)?$/);
        if (!m) { showToast('Use XdY+Z (ex.: 2d6+3)'); return; }
        const n = Math.min(30, Math.max(1, Number(m[1]) || 1)), s = Math.min(1000, Math.max(2, Number(m[2]))), mod = Number(m[3]) || 0;
        const rolls = Array.from({ length: n }, () => rollDie(s));
        recordRoll(expr, rolls.reduce((a,b)=>a+b,0) + mod, `[${rolls.join(', ')}]${mod ? (mod > 0 ? ' +' + mod : ' ' + mod) : ''}`);
      }
      document.getElementById('rollCustomBtn').addEventListener('click', () => rollExpr(document.getElementById('customDiceExpr').value));
      document.querySelectorAll('.qdice-btn').forEach(b => b.addEventListener('click', () => rollExpr(b.dataset.quickdice)));
      document.getElementById('clearRollHistoryBtn').addEventListener('click', () => { state.rollHistory = []; safeSet('op_v13_rolls', []); renderRollHistory(); });

      // =====================================================================
      // GITHUB SYNC (mesa.json) + EXPORTAR / IMPORTAR JSON
      // =====================================================================
      const ghCfgKey = 'op_v13_gh_cfg';
      const defaultGhCfg = { repo: 'Bryan-OLima/EscudoOrdem', branch: 'main', path: 'mesa.json', token: '' };
      let ghCfg = { ...defaultGhCfg, ...safeGet(ghCfgKey, {}) };
      let lastGhSha = null;

      const syncModal = document.getElementById('syncModal');
      const syncStatusBox = document.getElementById('syncStatusBox');
      const setSyncStatus = (msg, isErr = false) => {
        syncStatusBox.classList.remove('hidden', 'sync-status--error', 'sync-status--ok');
        syncStatusBox.classList.add(isErr ? 'sync-status--error' : 'sync-status--ok');
        syncStatusBox.textContent = msg;
      };

      const readGhInputs = () => {
        ghCfg = {
          repo: document.getElementById('ghRepo').value.trim() || defaultGhCfg.repo,
          branch: document.getElementById('ghBranch').value.trim() || 'main',
          path: document.getElementById('ghPath').value.trim().replace(/^\/+/, '') || 'mesa.json',
          token: document.getElementById('ghToken').value.trim()
        };
        safeSet(ghCfgKey, ghCfg);
        return ghCfg;
      };

      const openSyncModal = () => {
        document.getElementById('ghRepo').value = ghCfg.repo;
        document.getElementById('ghBranch').value = ghCfg.branch;
        document.getElementById('ghPath').value = ghCfg.path;
        document.getElementById('ghToken').value = ghCfg.token;
        syncModal.classList.remove('hidden');
      };
      const closeSyncModal = () => syncModal.classList.add('hidden');

      document.getElementById('openSyncModalBtn').addEventListener('click', openSyncModal);
      document.getElementById('openSyncModalBtnMobile').addEventListener('click', openSyncModal);
      document.getElementById('closeSyncModalBtn').addEventListener('click', closeSyncModal);
      syncModal.addEventListener('click', e => { if (e.target === syncModal) closeSyncModal(); });
      document.getElementById('saveGhCfgBtn').addEventListener('click', () => {
        readGhInputs();
        setSyncStatus('Configuração salva neste navegador.');
      });

      const utf8ToB64 = str => {
        const bytes = new TextEncoder().encode(str);
        let bin = '';
        for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
        return btoa(bin);
      };
      const b64ToUtf8 = b64 => {
        const bin = atob(b64.replace(/\n/g, ''));
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new TextDecoder().decode(bytes);
      };

      const collectPayload = () => ({
        version: '1.3',
        updatedAt: new Date().toISOString(),
        notes: document.getElementById('gmNotes').value,
        combatants: state.combatants,
        turnIndex: state.turnIndex,
        round: state.round,
        pinnedIds: state.pinnedIds,
        rollHistory: state.rollHistory
      });

      const applyPayload = data => {
        if (!data || typeof data !== 'object') return;
        if (typeof data.notes === 'string') {
          document.getElementById('gmNotes').value = data.notes;
          safeSet('op_v13_notes', data.notes);
        }
        if (Array.isArray(data.combatants)) {
          state.combatants = data.combatants;
          safeSet('op_v13_combatants', state.combatants);
        }
        if (typeof data.turnIndex === 'number') state.turnIndex = data.turnIndex;
        if (typeof data.round === 'number') state.round = Math.max(1, data.round);
        if (Array.isArray(data.pinnedIds)) {
          state.pinnedIds = data.pinnedIds;
          safeSet('op_v13_pins', state.pinnedIds);
          document.getElementById('pinCount').textContent = state.pinnedIds.length;
        }
        if (Array.isArray(data.rollHistory)) {
          state.rollHistory = data.rollHistory;
          safeSet('op_v13_rolls', state.rollHistory);
        }
        renderCombatants();
        renderPinned();
        renderRollHistory();
        renderCardsAll();
      };

      document.getElementById('ghPullBtn').addEventListener('click', async () => {
        const cfg = readGhInputs();
        setSyncStatus('Carregando do GitHub...');
        try {
          const headers = { Accept: 'application/vnd.github+json' };
          if (cfg.token) headers.Authorization = `Bearer ${cfg.token}`;
          const url = `https://api.github.com/repos/${cfg.repo}/contents/${cfg.path}?ref=${encodeURIComponent(cfg.branch)}&_=${Date.now()}`;
          const res = await fetch(url, { headers });
          if (!res.ok) throw new Error(`HTTP ${res.status} — confira repo, branch, arquivo ou token.`);
          const file = await res.json();
          lastGhSha = file.sha || null;
          const contentText = file.content ? b64ToUtf8(file.content) : '{}';
          const parsed = contentText.trim() ? JSON.parse(contentText) : {};
          applyPayload(parsed);
          setSyncStatus(`Carregado com sucesso! (${new Date().toLocaleTimeString('pt-BR')})`);
          showToast('Dados carregados do GitHub');
        } catch (err) {
          setSyncStatus(`Erro ao carregar: ${err.message}`, true);
        }
      });

      document.getElementById('ghPushBtn').addEventListener('click', async () => {
        const cfg = readGhInputs();
        if (!cfg.token) {
          setSyncStatus('Cole seu Fine-grained PAT do GitHub para salvar no repositório.', true);
          return;
        }
        setSyncStatus('Salvando no GitHub...');
        try {
          const apiBase = `https://api.github.com/repos/${cfg.repo}/contents/${cfg.path}`;
          const headers = {
            Accept: 'application/vnd.github+json',
            Authorization: `Bearer ${cfg.token}`,
            'Content-Type': 'application/json'
          };
          // Buscar sha atual para evitar conflito
          const metaRes = await fetch(`${apiBase}?ref=${encodeURIComponent(cfg.branch)}&_=${Date.now()}`, { headers });
          if (metaRes.ok) {
            const meta = await metaRes.json();
            lastGhSha = meta.sha || lastGhSha;
          } else if (metaRes.status !== 404) {
            throw new Error(`HTTP ${metaRes.status} ao verificar o arquivo.`);
          }
          const jsonStr = JSON.stringify(collectPayload(), null, 2);
          const body = {
            message: `Atualiza ${cfg.path} via Escudo do Mestre`,
            content: utf8ToB64(jsonStr),
            branch: cfg.branch
          };
          if (lastGhSha) body.sha = lastGhSha;
          const putRes = await fetch(apiBase, { method: 'PUT', headers, body: JSON.stringify(body) });
          if (!putRes.ok) {
            const errBody = await putRes.json().catch(() => ({}));
            throw new Error(errBody.message || `HTTP ${putRes.status}`);
          }
          const out = await putRes.json();
          lastGhSha = out.content?.sha || lastGhSha;
          setSyncStatus(`Salvo em ${cfg.repo}/${cfg.path} (${new Date().toLocaleTimeString('pt-BR')})`);
          showToast('mesa.json salvo no GitHub!');
        } catch (err) {
          setSyncStatus(`Erro ao salvar: ${err.message}`, true);
        }
      });

      document.getElementById('exportJsonBtn').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(collectPayload(), null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'mesa.json';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        setSyncStatus('Arquivo mesa.json baixado!');
      });

      document.getElementById('importJsonInput').addEventListener('change', e => {
        const f = e.target.files?.[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            applyPayload(parsed);
            setSyncStatus(`Importado de ${f.name}!`);
            showToast('Backup JSON importado');
          } catch {
            setSyncStatus('Arquivo JSON inválido.', true);
          }
        };
        reader.readAsText(f);
        e.target.value = '';
      });

      lucide.createIcons();
    });
