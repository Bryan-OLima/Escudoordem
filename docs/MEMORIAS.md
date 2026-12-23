# Memórias do Projeto — Escudo do Mestre (Ordem Paranormal RPG v1.3)

Este documento reúne o contexto vivo do projeto para manter continuidade entre sessões de desenvolvimento.

## Visão Geral
- **Nome:** Escudo do Mestre — Ordem Paranormal RPG v1.3
- **Objetivo:** Aplicação web para mestres de Ordem Paranormal RPG v1.3 reunindo consulta rápida de regras (ações, situações, equipamentos, condições, sanidade, perícias/DT), rastreador de combate, rolador de dados, regras fixadas, anotações e área do mestre.
- **Idioma:** Português do Brasil (`pt-BR`) em toda a interface, dados de regras e documentação.

## Linha do Tempo e Estado Atual
1. **Origem:** Projeto iniciado em HTML, CSS e JavaScript puros, com CSS organizado por tokens e identidade visual inspirada no livro de regras de Ordem Paranormal.
2. **Tela de Login Editorial:** Criada no estilo das páginas de leitura do livro de regras (`#f4f1ea`, `Cinzel`, `Crimson Pro`, `Caveat`, `JetBrains Mono`, carmesim `#991b1b`), com folha única centralizada, fundo temático de mapa investigativo baseado no **Medo**, descrição breve da aplicação e entrada exclusiva com **Google**.
3. **Autenticação e Hospedagem:** Integrado ao projeto Firebase `escudoordem-4e5be` com domínios autorizados configurados para o ambiente de preview e para o deploy no **Netlify**.
4. **Migração para React + TypeScript:** Todo o frontend foi migrado para React + TypeScript + Vite com React Router, reaproveitando integralmente os arquivos em `/css/` e removendo os scripts legados de `/js/`.
5. **Rotas Privadas e Dashboard do Mestre:**
   - `/login` — rota pública exclusiva para usuários não autenticados (`PublicOnlyRoute`).
   - `/` — rota protegida apontando diretamente para o **Escudo do Mestre** (`ShieldPage`).
   - `/dashboard` — rota protegida para o **Dashboard do Mestre** (`DashboardPage`), acessível clicando na foto ou no nome do mestre no canto superior.
6. **Ajustes Recentes no Escudo:**
   - Blocos **Sanidade & Loucura (Escudo 2)** e **Anotações do Mestre** ocupam a largura inteira da linha também no desktop (um abaixo do outro).
   - Botões de **Sync** foram mantidos **comentados** no cabeçalho (desktop e mobile), sem exclusão do modal ou da lógica, para possível uso futuro.
   - Arquivo `src/data/errors.json` foi criado **vazio (`{}`)** para futura normalização de erros, ainda sem vínculo no código.

7. **Identidade e Diálogos (dez/2026):**
   - Marca **Terminal da Ordem** aplicada com logo, favicons e títulos atualizados.
   - Fundo de mapa nas páginas do Escudo e do Dashboard (imagem em WebP).
   - `Dialog` e `ConfirmDialog` genéricos, com textos centralizados em `src/data/dialogs.json`.
8. **Firestore (dez/2026):** os dados da mesa agora vivem em `mesas/{uid}` no Cloud Firestore, com regras em `firestore.rules`, migração única do `localStorage` e botão de exclusão no Dashboard. Atenção à LGPD: ver ADR-05.
9. **Pendências conhecidas:** o `.env` existe, mas o código ainda usa as chaves fixas em `src/firebase/config.ts` (uso futuro, para tirar as chaves do repositório).

## Documentos Relacionados
- [Roadmap do Produto](./ROADMAP.md)
- [Decisões de Arquitetura](./ARQUITETURA.md)
- [Regras do Projeto](./REGRAS.md)
