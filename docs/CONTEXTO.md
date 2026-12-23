# Resumo e Contexto do Projeto — Terminal da Ordem / Escudo do Mestre (Ordem Paranormal RPG v1.3)

> Documento de contexto atualizado em **23/12/2026** para continuidade do desenvolvimento.
> Detalhes complementares: `docs/MEMORIAS.md`, `docs/ARQUITETURA.md`, `docs/REGRAS.md` e `docs/ROADMAP.md`.

---

## 1. Visão Geral
Aplicação web de **Escudo do Mestre digital** (marca **Terminal da Ordem**) para **Ordem Paranormal RPG (v1.3)**, para consulta rápida e gestão de sessão em mesa. Interface toda em pt-BR.

### Funcionalidades existentes
- **Login** exclusivo com Google (Firebase Auth), em tela editorial com fundo temático de mapa.
- **Escudo do Mestre (`/`)** com 7 abas: Escudo (visão geral + Anotações), Ações & Situações, Equipamentos, Condições, Sanidade, Perícias & DT e Rastreador de Mesa.
- **Ferramentas globais:** busca global (`Ctrl+K` ou `/`), Regras Fixadas (gaveta), Rolador de Dados (gaveta, com histórico).
- **Dashboard do Mestre (`/dashboard`)**, acessado pela foto/nome do mestre.
- **Diálogos genéricos:** `Dialog` e `ConfirmDialog` (textos em `src/data/dialogs.json`).
- **Persistência atual:** `localStorage` (`op_v13_*`). O Firestore será adicionado em breve.

---

## 2. Stack e Decisões
- **Frontend:** React 19 + TypeScript + Vite, SPA com React Router v7.
- **Estilo:** CSS puro por tokens em `/css/` (sem Tailwind nos componentes). Ordem de importação em `src/main.tsx`: tokens, base, styles, components, dialog, utilities, login, dashboard.
- **Auth:** Firebase Authentication (Google), projeto `escudoordem-4e5be`. Chaves públicas no front durante o MVP; futuramente um backend simples intermediará configurações sensíveis.
- **Config Firebase:** valores hoje fixos em `src/firebase/config.ts`. O `.env` existe mas **não é lido** pelo código; será usado futuramente para tirar as chaves do repositório.
- **Deploy:** GitHub + Netlify (`npm run build`, publicar `dist`, fallback SPA em `public/_redirects`).

---

## 3. Estrutura de Arquivos

```text
mesa/
├── index.html
├── css/                  # tokens, base, styles, components, dialog, utilities, login, dashboard
├── docs/                 # MEMORIAS, ARQUITETURA, REGRAS, ROADMAP
├── public/               # _redirects, favicons
└── src/
    ├── App.tsx, main.tsx
    ├── components/       # Dialog, ConfirmDialog, DiceDrawer, PinnedDrawer, SyncModal (legado em espera)
    ├── contexts/         # AuthContext (onAuthStateChanged)
    ├── data/             # shieldData.ts, dialogs.json, errors.json (vazio, em espera)
    ├── firebase/         # config.ts
    ├── hooks/            # useConfirmDialog
    ├── pages/            # LoginPage, ShieldPage, DashboardPage
    └── routes/           # ProtectedRoute, PublicOnlyRoute
```

---

## 4. Pontos de Atenção
- Não abrir via `file:///`; usar `npm run dev` (porta 3000). Domínios de preview/produção precisam estar autorizados no Firebase Console.
- `SyncModal`, botões de Sync comentados e `errors.json` devem ser preservados (ver `docs/REGRAS.md`).
- A pasta legada `public/assets/aistudio/` (restos do AI Studio) foi removida.

---

## 5. Próximos Passos
1. Integrar **Cloud Firestore** (substituir/complementar o `localStorage`: anotações, fixados, combatentes, histórico de rolagens).
2. Telas de loading, despedida (logout) e Settings.
3. Tela de fichas e tela de mesa com mapa.
4. Mover as chaves para `.env` e usá-las via `import.meta.env`.
