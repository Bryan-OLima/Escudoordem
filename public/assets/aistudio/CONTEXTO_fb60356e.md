# Resumo e Contexto do Projeto — Escudo do Mestre (Ordem Paranormal RPG v1.3)

> Documento de contexto gerado em **18/12/2026** para continuidade do desenvolvimento.

---

## 1. Visão Geral do Projeto
Aplicação web de **Escudo do Mestre digital** para **Ordem Paranormal RPG (v1.3)**, projetada para consulta rápida e gerenciamento de sessão em mesa.

### Funcionalidades existentes
- **7 painéis/abas de navegação:**
  1. **Escudo (4 Painéis / Visão Geral):** resumo rápido de Ações, Situações, Equipamentos, Condições, Sanidade & Loucura + bloco de **Anotações do Mestre**.
  2. **Ações & Situações:** ações padrão/movimento/completa/reações, manobras e interlúdio.
  3. **Equipamentos:** tabelas filtráveis de armas, munições, proteções, modificações e regras.
  4. **Condições (v1.3):** catálogo de condições com filtro por categoria e destaque para regras v1.3.
  5. **Sanidade:** regras de Perturbado/Enlouquecendo e roladores automáticos para tabelas de Insanidade (`1d20`), Inspiração Resoluta (`1d10`) e Loucura Não Letal (`1d6`).
  6. **Perícias & DT:** tabela de perícias filtrável por atributo e "Só Treinadas", além de referências de DT, Ajuda e Novas Tentativas.
  7. **Rastreador de Mesa:** controle de iniciativa, rodada/turno, PV/PE/SAN e condições por combatente.
- **Ferramentas globais:**
  - Busca global (`Ctrl+K` ou `/`) com filtro por categoria e highlight de termos.
  - Sistema de **Regras Fixadas** (gaveta lateral).
  - **Rolador de Dados** (gaveta lateral) por atributo/perícia ou expressão livre, com histórico.
  - Persistência atual em `localStorage` (`op_v13_*`) e modal legado de sincronização via GitHub (`mesa.json`).

---

## 2. Diretrizes e Decisões Arquiteturais
- **Stack Front-end:** **HTML, CSS e JS puros (Vanilla)** — sem frameworks e **sem Tailwind CSS** (para controle total do código e dos estilos).
- **Fidelidade Visual:** manter **exatamente o mesmo layout e identidade visual** original (tema escuro de moldura + painéis em textura de papel `#f4f1ea`, tipografias *Caveat*, *Inter* e *JetBrains Mono*, ícones *Lucide* e destaques em carmesim `#991b1b`).
- **Organização Incremental:** separar responsabilidades em arquivos dedicados conforme o projeto evolui, sem criar complexidade desnecessária ("sem firulas").
- **Backend / BaaS (MVP):**
  - Uso direto do **Firebase** no front-end neste primeiro momento (**Firebase Authentication** com provedor **Google** + **Cloud Firestore**).
  - As chaves do `firebaseConfig` permanecem públicas no front durante o MVP.
  - Futuramente será criado um backend simples (em stack gratuita e fácil de hospedar) para intermediar/esconder configurações sensíveis.

---

## 3. Estrutura Atual de Arquivos

```text
mesa/
├── index.html            # Marcação HTML principal da aplicação (sem CSS/JS inline)
├── CONTEXTO.md           # Este documento de resumo e contexto
├── css/
│   ├── tokens.css        # Design tokens (:root): paleta (ink, paper, night, crimson), fontes, tamanhos, espaçamentos, sombras e z-index
│   ├── base.css          # Reset/normalização (baseado no preflight) e estilos globais do <body>
│   ├── styles.css        # Identidade visual temática (.shield-panel, .shield-card, .shield-heading, .shield-subbar, animações, scrollbar)
│   ├── components.css    # Componentes normalizados (.chip, .tab-btn, .btn-*, .card, .drawer, .modal-*, .data-table, etc.)
│   └── utilities.css     # Utilitários pontuais de apoio para layout/tipografia (.hidden, espaçamentos, etc.)
└── js/
    ├── firebase.js       # Inicialização do Firebase App e Analytics (ES Module)
    └── app.js            # Dados das regras v1.3, estado, renderização das abas, busca, dados, rastreador e eventos
```

---

## 4. Histórico do Que Já Foi Feito
1. **Desmembramento do arquivo monolítico:**
   - O arquivo original único (`escudo_do_mestre_ordem_paranormal_rpg_v1_3.html`, ~1.880 linhas) foi separado em HTML, CSS e JS independentes e depois removido.
2. **Migração de Tailwind CDN para CSS Puro com Tokens:**
   - Removido `<script src="https://cdn.tailwindcss.com/3.4.17"></script>` e o `tailwind.config` inline do `index.html`.
   - Analisadas todas as combinações repetidas de classes no HTML (478 atributos) e nos templates de `js/app.js` (134 atributos), normalizando-as em componentes semânticos (`css/components.css`) apoiados por variáveis globais (`css/tokens.css`).
3. **Configuração Inicial do Firebase:**
   - Criado `js/firebase.js` (`type="module"`) conectado ao projeto Firebase **`escudoordem-4e5be`** (`initializeApp` + `getAnalytics`).
   - Referenciado no `index.html` antes de `js/app.js`.

---

## 5. Pontos de Atenção Técnicos
- **Execução via Servidor HTTP Local:** como `js/firebase.js` usa `type="module"` (e o Google Auth exige domínio autorizado), o projeto **não deve ser aberto via `file:///`**. Deve rodar em `http://localhost` (ex.: `npx serve`, `python -m http.server` ou VS Code Live Server — lembrando de autorizar `127.0.0.1` no Console do Firebase caso use Live Server nesse IP).
- **Versão da CDN do Firebase:** `js/firebase.js` utiliza a URL `https://www.gstatic.com/firebasejs/13.5.1/...` fornecida no snippet do console; ao subir em servidor local, validar no DevTools se o módulo resolve normalmente.
- **Revisão Visual Pós-Tailwind:** o script automatizado de regressão visual (comparação computada contra o baseline com Tailwind) foi interrompido antes de concluir 100% dos cenários; vale fazer uma checagem visual rápida nas abas e gavetas ao abrir no navegador.

---

## 6. Próximos Passos (Backlog Imediato)
1. **Definir o fluxo da tela de Login (pendente de resposta do usuário):**
   - **Acesso obrigatório vs. opcional:** bloquear o Escudo até autenticar ou permitir uso livre com botão de login no topo?
   - **Formato:** página dedicada (`login.html`) seguindo a estética do Escudo ou overlay/tela integrada no `index.html`?
2. **Implementar Firebase Auth (Google):**
   - Adicionar `getAuth`, `GoogleAuthProvider`, `signInWithPopup`, `signOut` e `onAuthStateChanged`.
   - Garantir que o método **Google** esteja ativo em *Authentication → Sign-in method* no Console do Firebase.
3. **Integrar Cloud Firestore:**
   - Substituir/sincronizar os dados hoje salvos em `localStorage` / `mesa.json` (anotações do mestre, regras fixadas, combatentes do rastreador, histórico de rolagens) com documentos por usuário/mesa no Firestore.
4. **Modularização gradual do `js/app.js`:**
   - Conforme a aplicação crescer, separar base de dados estática (`data.js`), autenticação (`auth.js`), banco (`db.js`) e UI.
