# Decisões de Arquitetura (ADR)

Registro das principais escolhas técnicas do projeto e seus motivos.

---

## ADR-01 — Stack de Frontend: React + TypeScript + Vite
- **Status:** Aceita (em produção)
- **Contexto:** A aplicação começou em HTML/CSS/JS puros e precisava de melhor gerenciamento de estado de autenticação, proteção de rotas e escalabilidade para novas telas (Dashboard, Settings, Fichas, Mesa com mapa).
- **Decisão:** Adotar **React 19 + TypeScript + Vite** como SPA client-side, com **React Router v7** para controle de navegação.
- **Observação:** Em discussões futuras sobre SSR/fullstack, frameworks como Next.js podem ser reavaliados caso surja necessidade de renderização no servidor; atualmente a aplicação opera como SPA estática de build leve (`dist/`).

## ADR-02 — Controle de Acesso e Rotas Privadas
- **Status:** Aceita
- **Decisão:** Todas as rotas da aplicação são privadas por padrão via `ProtectedRoute`, exceto `/login` (protegida no sentido inverso por `PublicOnlyRoute` para redirecionar usuários já autenticados).
- **Fluxo:**
  - Não autenticado em qualquer rota privada → redireciona para `/login`.
  - Autenticado em `/login` → redireciona diretamente para `/` (Escudo do Mestre).
  - Rota curinga `*` → redireciona para `/`.
- **Estado de Auth:** Centralizado em `src/contexts/AuthContext.tsx` usando `onAuthStateChanged`.

## ADR-03 — Autenticação com Firebase Auth (Google)
- **Status:** Aceita
- **Decisão:** Utilizar **Firebase Authentication** vinculado ao projeto `escudoordem-4e5be`, com **Google** como único provedor de login (`signInWithPopup` + `GoogleAuthProvider`).
- **Motivo:** Reduz atrito de entrada, elimina gestão própria de senhas e aproveita foto e nome do perfil Google no cabeçalho e no Dashboard do Mestre.

## ADR-04 — Sistema Visual em CSS Puro por Tokens
- **Status:** Aceita
- **Decisão:** Manter integralmente a arquitetura de CSS puro em `/css/` baseada exclusivamente em variáveis de `css/tokens.css`, sem introduzir classes utilitárias Tailwind nos componentes.
- **Ordem de cascata (`src/main.tsx`):**
  1. `tokens.css`
  2. `base.css`
  3. `styles.css`
  4. `components.css`
  5. `dialog.css`
  6. `utilities.css`
  7. `login.css`
  8. `dashboard.css`
- **Motivo:** Preservar 100% da identidade editorial do livro de regras de Ordem Paranormal RPG v1.3 e manter estilos previsíveis e fáceis de evoluir.

## ADR-05 — Persistência Local e Preparação para Evolução
- **Status:** Aceita (provisória para dados de mesa)
- **Decisão:** Manter dados rápidos de sessão (combatentes, regras fixadas, histórico de rolagens e anotações) em `localStorage` sob o prefixo `op_v13_*`.
- **Itens preparados:**
  - `src/data/errors.json` criado vazio para normalização futura de mensagens de erro.
  - Botão de **Sync** comentado no cabeçalho com `SyncModal` preservado para eventual reativação ou substituição por persistência em nuvem.

## ADR-06 — Versionamento e Deploy (GitHub + Netlify)
- **Status:** Aceita
- **Decisão:** Versionar o código-fonte no GitHub e publicar o build estático no Netlify.
- **Configuração de Deploy:**
  - Build command: `npm run build`
  - Publish directory: `dist`
  - SPA fallback: `public/_redirects` com `/* /index.html 200`
  - Domínios de preview e produção autorizados no Firebase Console.
