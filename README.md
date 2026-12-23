# Espaço Corpo Ativo

Monorepo full-stack criado com Next.js, React, NestJS, TypeScript e Tailwind CSS.

## Estrutura

- `apps/web`: frontend Next.js App Router com componentes React e Tailwind CSS.
- `apps/api`: API NestJS com validação, CORS e documentação Swagger.
- `packages/contracts`: tipos compartilhados entre frontend e backend.
- `turbo.json`: orquestração de build, lint e desenvolvimento.

## Desenvolvimento

```bash
npm install
npm run dev
```

- Frontend: `http://localhost:3000`
- API: `http://localhost:3001/api`
- Swagger: `http://localhost:3001/api/docs`

## Validação

```bash
npm run typecheck
npm run lint
npm run build
```

As variáveis de ambiente estão documentadas em `.env.example`.

## Configuração inicial do painel administrativo

Defina temporariamente `ADMIN_INITIAL_EMAIL` e `ADMIN_INITIAL_PASSWORD` no ambiente da API e
inicie o backend. O primeiro acesso cria o único usuário administrador com a senha armazenada
como hash seguro. Remova essas variáveis após a configuração inicial.

Não há cadastro público de administradores. A senha inicial não deve ser enviada ao frontend,
armazenada no código-fonte ou reutilizada em outros ambientes.
