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

## ADR-05 — Persistência no Cloud Firestore e Minimização de Dados (LGPD)
- **Status:** Aceita
- **Decisão:** Os dados da mesa (anotações, combatentes, regras fixadas e últimas rolagens) ficam em **um único documento por usuário**: `mesas/{uid}`. Substitui o antigo `localStorage` (`op_v13_*`).
- **Camadas:**
  - `src/firebase/mesaRepository.ts`: leitura, gravação por campo (merge), exclusão, validação e limites (`MESA_LIMITS`).
  - `src/contexts/MesaContext.tsx`: estado em memória com gravação adiada (800 ms), nova tentativa após falha (5 s), gravação imediata ao ocultar a aba, trocar de página e antes de sair da conta.
  - `firestore.rules`: só o dono acessa `mesas/{uid}`; campos e tamanhos validados; todo o resto é negado. As regras precisam ser publicadas no Console do Firebase (ou `firebase deploy --only firestore:rules`).
- **Minimização (LGPD):**
  - Nome, e-mail e foto **não** são copiados para o Firestore; ficam só no Firebase Auth.
  - Turno e rodada do combate não são persistidos (estado efêmero).
  - Histórico de rolagens limitado às últimas 15; anotações limitadas a 20.000 caracteres.
  - Cache do Firestore **em memória**: nada do Escudo fica gravado no dispositivo após fechar a aba.
  - O usuário pode exportar um backup e **excluir todos os dados** no Dashboard ("Privacidade e dados").
- **Migração:** no primeiro acesso, se não houver documento na nuvem e existirem chaves `op_v13_*` no navegador, elas são enviadas uma única vez e só então apagadas localmente. Se o documento já existir na nuvem, ele prevalece e as chaves locais antigas são removidas.
- **Limitações conhecidas:** sem sincronização em tempo real entre dispositivos (vale a última gravação) e sem uso offline ao abrir o app sem conexão.
- **Itens preparados:**
  - `src/data/errors.json` criado vazio para normalização futura de mensagens de erro.
  - Botão de **Sync** comentado no cabeçalho com `SyncModal` preservado para eventual reativação.
- **Fora do Firestore:** apenas a confirmação do aviso de projeto não oficial (`op_v13_disclaimer_ack`) continua no `localStorage`, por não ser dado pessoal.

## ADR-06 — Versionamento e Deploy (GitHub + Netlify)
- **Status:** Aceita
- **Decisão:** Versionar o código-fonte no GitHub e publicar o build estático no Netlify.
- **Configuração de Deploy:**
  - Build command: `npm run build`
  - Publish directory: `dist`
  - SPA fallback: `public/_redirects` com `/* /index.html 200`
  - Domínios de preview e produção autorizados no Firebase Console.
