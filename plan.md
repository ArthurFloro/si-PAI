# Sistema de Controle de Pagamentos da Pelada

Este documento detalha o plano de implementação do sistema de controle de pagamentos ("si-PAI"). O objetivo é ter uma plataforma simples e segura onde:
1. **Mensalistas** (pagam R$ 10) possuam login para registrar pagamentos, mês de referência e anexar comprovantes.
2. **Diaristas** (pagam R$ 5) também sejam contabilizados no sistema.
3. **Administrador** tenha acesso a todos os pagamentos e possa aprovar envios, além de exportar relatórios em CSV e PDF.

## User Review Required

> [!WARNING]
> **Planilha Não Encontrada:** Você mencionou que anexou uma planilha de controle de pagamentos, porém ela não foi enviada nesta conversa. Por favor, detalhe quais colunas ela possui ou se as regras de Mensalista/Diarista que descreveu já cobrem o necessário.

> [!IMPORTANT]
> **Armazenamento de Arquivos e Banco de Dados (Deploy Gratuito):**
> Você mencionou SQLite. O SQLite é ótimo para desenvolvimento, mas em provedores de nuvem gratuitos baseados em "serverless" (como Vercel) ou instâncias efêmeras (como Render sem disco persistente), **o banco de dados e as imagens de comprovantes serão deletados toda vez que o servidor reiniciar.**
> 
> **Minha Recomendação para o Deploy 100% Free e Seguro:**
> 1. **Banco de Dados:** Utilizar o **Neon** ou **Supabase** (que oferecem PostgreSQL grátis). O seu projeto já tem um bloco `production` no `knexfile.ts` preparado para Postgres, então a migração será transparente.
> 2. **Imagens/Comprovantes:** Utilizar o **Cloudinary** ou o próprio **Supabase Storage** para salvar as fotos dos comprovantes. Se salvarmos localmente no servidor Node.js gratuito, as imagens vão sumir!
> 3. **Deploy Backend:** Render (Web Service Free) ou Vercel.
> 4. **Deploy Frontend:** Vercel (Totalmente gratuito e excelente para React).
> 
> *Gostaria que você me confirmasse se concorda com essas alternativas ou se prefere hospedar em uma VPS própria.*

## Open Questions

> [!NOTE]
> 1. **Diaristas fazem login?** O diarista também vai entrar no sistema para mandar comprovante de cada pelada ou quem lança o pagamento do diarista é o Administrador?
> 2. **Como o diarista se cadastra?** O admin cria as contas ou terá uma página pública de cadastro?

## Proposed Changes

### 1. Correções Críticas no Backend Existente

Identifiquei alguns erros na sua migration atual que não condizem com a implementação dos seus services.

- [MODIFY] `src/database/migrations/20260505172546_create_initial_tables.ts`
  - A tabela `payments` atualmente define `table.uuid('id').references('id').inTable('users')` o que significa que o ID do pagamento é igual ao do usuário. Precisamos de um `id` primário (UUID) e uma coluna `user_id` separada para ser a foreign key.
  - O campo `is_corfimed` está escrito errado, o serviço chama de `is_confirmed`. Corrigirei isso.

### 2. Estruturação do Backend (Fastify + Node.js)

- [NEW] **Autenticação:** Criar rota e controller de `/login` que valida usuário e senha (usando `bcryptjs`) e devolve o Token JWT.
- [NEW] **Upload de Comprovantes:** Configurar o `@fastify/multipart` para receber a imagem do comprovante e realizar o upload (para nuvem ou localmente durante o DEV).
- [NEW] **Rotas e Controllers:** Refatorar as rotas em `src/http/controllers/` para criar, listar e aprovar pagamentos.
- [NEW] **Exportação de Relatórios:** Implementar rotas `/admin/reports/csv` (usando a lib `json2csv`) e `/admin/reports/pdf` (usando `pdfmake` ou `puppeteer`) protegidas pelo middleware `verifyUserRole('admin')`.

### 3. Criação do Frontend (Vite + React)

Como o projeto atual contém apenas o Backend, iniciarei o projeto Frontend dentro de uma nova pasta (ou repositório, dependendo da sua preferência, mas faremos na mesma workspace por enquanto).

- **Setup do Projeto:** `npm create vite@latest web -- --template react-ts`
- **Estilização e Componentes:** Instalação do TailwindCSS, Shadcn UI e Lucide React para ícones.
- **Gerenciamento de Dados:** Configuração do React Query e Axios para chamadas à API.
- **Telas Iniciais:**
  - `Login`: Tela bonita e minimalista.
  - `Dashboard Mensalista`: Ver status mensal, botão para "Avisar Pagamento" (fazendo upload da foto).
  - `Dashboard Admin`: Tabela com todos os pagamentos aguardando aprovação, listagem geral de usuários, e botões de "Exportar PDF/CSV".

## Verification Plan

### Testes Manuais e de API
- Recriar o banco de dados e rodar as seeds (`npm run knex -- migrate:rollback`, `migrate:latest` e `seed:run`).
- Fazer chamadas diretas via Client (Insomnia/Postman) ou testes End-to-End para garantir que o fluxo de Login -> Cadastro de Pagamento -> Aprovação pelo Admin está funcionando perfeitamente.
- Testar a geração e download do arquivo CSV e PDF no ambiente de desenvolvimento.

---
**Aguardando seu feedback!** Responda às perguntas e avise se podemos seguir com a reconstrução da migration e estruturação base do backend.
