# Roadmap — Escudo do Mestre

Planejamento evolutivo de telas e funcionalidades do projeto.

## Próximas Entregas (Planejado)

- [ ] **Chaves via `.env`**
  - Fazer `src/firebase/config.ts` ler `import.meta.env.VITE_FIREBASE_*` para tirar as chaves do repositório.
- [ ] **Telas de loading**
  - Criar estados e telas de carregamento dedicados e alinhados à identidade visual de Ordem Paranormal (verificação de sessão, transição de rotas e carregamentos futuros de dados).
- [ ] **Refatorar o `ShieldPage.tsx`** _(prioridade: logo depois do Firestore e das telas de loading)_
  - Hoje o arquivo tem cerca de 1.950 linhas, com cabeçalho, 7 abas, busca, rolador, rastreador e anotações no mesmo componente. Dividir sem mudar o comportamento, em um commit só de movimentação de código (separado do commit do Firestore).
  - Cada aba vira um componente em `src/pages/shield/tabs/`: `OverviewTab`, `AcoesTab`, `EquipamentosTab`, `CondicoesTab`, `SanidadeTab`, `PericiasTab` e `RastreadorTab`.
  - O cabeçalho (com busca e abas de navegação) vira `ShieldHeader`. A lógica vai para hooks como `useDiceRoller` e `useGlobalSearch`. O estado da mesa já está no `MesaContext`.
  - O `ShieldPage` fica só como orquestrador (cerca de 200 a 300 linhas).
  - Cuidados: filtros, `pinnedIds`, `renderPinButton` e `showToast` são compartilhados entre abas (virar props ou contexto, é onde mais dá para errar). O arquivo está em CRLF e o diff será grande. Medir a tela antes (cabeçalho, abas e gavetas) para comparar depois.
  - Depois, avaliar extrair as seções do `DashboardPage.tsx` (já passou de 330 linhas e ganhou a seção de privacidade).
- [ ] **Tela de despedida (tchau) ao deslogar**
  - Exibir uma tela intermediária temática quando o mestre sair da conta, antes de retornar ao login.
- [ ] **Tela de configurações (Settings)**
  - Área dedicada a ajustes específicos da conta e do aplicativo.
  - Escopo inicial previsto: permitir alterar o nome de exibição do mestre.
- [ ] **Tela de fichas**
  - Criação, consulta e organização de fichas de agentes/personagens integradas ao fluxo de sessão do mestre.
- [ ] **Tela de mesa com suporte a mapa**
  - Ambiente de mesa interativo com suporte a mapas para cenas de investigação e combate.

## Em Espera / Preparado no Código

- [ ] **Normalização de erros**
  - Arquivo `src/data/errors.json` criado vazio aguardando definição do dicionário e da camada de tratamento de erros.
- [ ] **Sincronização (Sync)**
  - Botões mantidos comentados no cabeçalho do Escudo e `SyncModal` preservado para avaliação futura (GitHub/JSON ou nuvem).

## Concluído

- [x] Cloud Firestore: anotações, combatentes, fixados e rolagens migrados do `localStorage`, com regras de segurança, migração automática e exclusão de dados pelo usuário (ADR-05)
- [x] Marca Terminal da Ordem (logo, favicons, títulos) e fundo de mapa no Escudo e no Dashboard
- [x] `Dialog` e `ConfirmDialog` genéricos com textos em `dialogs.json`
- [x] Migração da aplicação para React + TypeScript + Vite reaproveitando todos os CSS originais
- [x] Autenticação com Google via Firebase Auth e proteção de rotas (`ProtectedRoute` / `PublicOnlyRoute`)
- [x] Tela de login editorial com fundo temático baseado no Medo
- [x] Escudo do Mestre v1.3 completo (7 abas, busca global `Ctrl+K`, rolador, fixados, rastreador e anotações)
- [x] Layout em linha inteira para Sanidade & Loucura e Anotações do Mestre no desktop
- [x] Rota e página base do Dashboard do Mestre (`/dashboard`) acessada pela foto ou nome no cabeçalho
