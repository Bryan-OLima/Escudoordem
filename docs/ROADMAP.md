# Roadmap — Escudo do Mestre

Planejamento evolutivo de telas e funcionalidades do projeto.

## Próximas Entregas (Planejado)

- [ ] **Cloud Firestore**
  - Persistir na nuvem os dados hoje em `localStorage` (anotações, fixados, combatentes, histórico de rolagens).
- [ ] **Chaves via `.env`**
  - Fazer `src/firebase/config.ts` ler `import.meta.env.VITE_FIREBASE_*` para tirar as chaves do repositório.
- [ ] **Telas de loading**
  - Criar estados e telas de carregamento dedicados e alinhados à identidade visual de Ordem Paranormal (verificação de sessão, transição de rotas e carregamentos futuros de dados).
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

- [x] Marca Terminal da Ordem (logo, favicons, títulos) e fundo de mapa no Escudo e no Dashboard
- [x] `Dialog` e `ConfirmDialog` genéricos com textos em `dialogs.json`
- [x] Migração da aplicação para React + TypeScript + Vite reaproveitando todos os CSS originais
- [x] Autenticação com Google via Firebase Auth e proteção de rotas (`ProtectedRoute` / `PublicOnlyRoute`)
- [x] Tela de login editorial com fundo temático baseado no Medo
- [x] Escudo do Mestre v1.3 completo (7 abas, busca global `Ctrl+K`, rolador, fixados, rastreador e anotações)
- [x] Layout em linha inteira para Sanidade & Loucura e Anotações do Mestre no desktop
- [x] Rota e página base do Dashboard do Mestre (`/dashboard`) acessada pela foto ou nome no cabeçalho
