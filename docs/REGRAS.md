# Regras do Projeto

Diretrizes operacionais, visuais e de código que guiam todas as alterações. Este documento será alimentado continuamente conforme o projeto evoluir.

## Identidade Visual e CSS
1. **CSS puro baseado em tokens:** Toda estilização deve usar os arquivos em `/css/` e as variáveis definidas em `css/tokens.css`. Não misturar classes utilitárias Tailwind nos componentes.
2. **Coerência com Ordem Paranormal RPG v1.3:** Novas páginas (Dashboard, Settings, Fichas, Mesa, Loading, Despedida) devem seguir a mesma linguagem visual de papel, tinta, tipografia (`Caveat`, `Cinzel`, `Crimson Pro`, `JetBrains Mono`) e carmesim (`#991b1b`).

## Autenticação e Rotas
3. **Rotas privadas por padrão:** Toda nova página deve ser protegida por `ProtectedRoute`, exceto telas explicitamente públicas (como `/login` e futura tela de despedida).
4. **Login exclusivo via Google:** Manter Google como opção de entrada até decisão explícita em contrário.
5. **Rota inicial:** Após confirmar o login, o usuário deve ser direcionado diretamente para `/` (Escudo do Mestre).

## Código e Manutenção
6. **Preservar itens em espera:** Não excluir código marcado como guardado para uso futuro (como os botões comentados de **Sync** e o componente `SyncModal`).
7. **Normalização de erros:** Manter `src/data/errors.json` intacto até definirmos o padrão oficial de normalização de erros.
8. **Idioma:** Textos da interface, rótulos, mensagens e documentação devem estar sempre em Português do Brasil (`pt-BR`).

---

## Novas Regras (Espaço para Alimentação Contínua)
- **Diálogos:** todo diálogo novo deve ser construído sobre `src/components/Dialog.tsx`; confirmações usam `ConfirmDialog` (`variant="danger"` para ações destrutivas). O `SyncModal` legado permanece como está.
- **Dados e LGPD:** só gravar no Firestore o que o usuário digita e que seja necessário para o app funcionar. Não copiar nome, e-mail ou foto para o banco, não registrar IP ou identificadores extras e manter limites de tamanho nos campos. Todo campo novo precisa ser adicionado também ao `sanitizeMesa` (`mesaRepository.ts`) e ao `firestore.rules`. Dados novos devem poder ser exportados e excluídos pelo usuário.
- _Adicionar novas regras de negócio, UX ou código abaixo conforme forem definidas._
